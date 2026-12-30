# Parcel scanner microtask batching

## Conditions

Strong junior+ · 30–40 min

**Topics:** New: event loop and microtasks (introduced today). Supporting: closures, callbacks, normalization, timers.

A parcel intake widget receives bursts of scanner codes and should send one batch notification for scans collected before its queued flush runs. Implement createScanBatcher(onBatch) returning scan(code). Normalize with trim and uppercase; ignore blanks; preserve duplicate scans. Queue one microtask per pending batch. For the sample A1, B2, A1 synchronous scans, one promise callback scanning C3 and one zero-delay timer scanning D4, predict and print the batches.

**Edge cases:** Blank scans produce no batch; repeated scans remain in order; a callback that calls scan again schedules a fresh batch instead of changing the delivered one.

## New concept primer

In a browser or Node example like this, synchronous JavaScript runs to completion. When the current stack finishes, queued microtasks (Promise.then callbacks and queueMicrotask callbacks) run in queue order before the next timer/task. Example: console.log('A'); queueMicrotask(() => console.log('B')); setTimeout(() => console.log('C'), 0); console.log('D'); prints A, D, B, C. Microtasks are not parallel; too much microtask work can delay rendering and timers.

## How to reason — interviewer questions

What runs immediately? Why does one flag prevent multiple flushes? Which variables remain reachable through the returned function? Predict the sample output. What if onBatch calls scan?

## Example first-person candidate answers

> I let the synchronous calls append to one private array. The first valid scan schedules a microtask and sets the flag, and later synchronous calls reuse that pending batch. After the stack clears the flush runs, before the later promise callback because it was queued first. The timer runs later. I detach and reset the buffer and flag before calling the external callback; any reentrant scan goes to a new batch. I would test duplicate and blank scans and check that all original batches stay unchanged.

## Walkthrough, mistakes and manual checks

1. Create a closure with a buffer and scheduling flag. 2. Normalize each code and reject blanks. 3. Queue a flush only if one is not scheduled. 4. Detach the completed batch, reset the state, and call onBatch. 5. Predict log order. Common mistakes: scheduling a microtask per scan; clearing the same array in place after passing it to the caller; resetting the flag after the callback. Manual checks: synchronous work finished, Batch: A1, B2, A1, Batch: C3, Batch: D4. Test a callback that scans another code.

**Alternative:** Use setTimeout(flush, 0) to batch until a later task. It may group more work and gives the browser a chance to process other tasks, but adds latency and changes the ordering. Microtask batching is appropriate for small synchronous bursts.

## Full working code

### script.js

```js
"use strict";

function createScanBatcher(onBatch) {
  // The returned scan function remembers one private buffer and scheduling flag.
  let pending = [];
  let scheduled = false;

  function flush() {
    // Detach the finished batch before invoking outside code. A scan triggered
    // inside onBatch must belong to a new batch, not mutate the delivered one.
    const batch = pending;
    pending = [];
    scheduled = false;
    onBatch(batch);
  }

  return function scan(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) return;
    pending.push(code);

    // One queued microtask is enough for all scans collected before it runs.
    if (!scheduled) {
      scheduled = true;
      queueMicrotask(flush);
    }
  };
}

const scan = createScanBatcher(batch => console.log("Batch:", batch.join(", ")));

// These synchronous inputs share a batch. Repeated parcels remain meaningful.
scan(" a1 ");
scan("B2");
scan("A1");
scan("   ");

Promise.resolve().then(() => scan("C3"));
setTimeout(() => scan("D4"), 0);

console.log("Synchronous work finished");
```
