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
