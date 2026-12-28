# Batch design export recovery

## Conditions

Strong junior+ · 35–45 min

**Topics:** New: Promise.allSettled (introduced today). Supporting: async/await, array map/filter, index mapping, timers.

A design export screen must process three files independently: cover (80 ms, succeeds first try), poster (20 ms, fails once), brochure (40 ms, fails twice). Run the first batch concurrently, retry failed jobs once concurrently, and return a report in input order with ready/failed status and filename/error. Do not retry successful jobs. Use deterministic mock promises; no server.

**Edge cases:** Empty batch; all jobs succeed; multiple failures settle in a different order than their inputs.

## New concept primer

Promise.allSettled([Promise.resolve('ok'), Promise.reject(new Error('offline'))]) resolves to two result objects, in input order: one with status fulfilled and value, one with status rejected and reason. Promise.all instead rejects if one input rejects; it does not cancel the others. Neither method starts promises on its own: invoking the export functions in map starts them.

## How to reason — interviewer questions

Why is allSettled more useful than all here? When do jobs start? How can the retry results be matched to the original rows? Predict which initial job settles first and where its result appears.

## Example first-person candidate answers

> I call the export function for every job in map, so the work is already in flight before I await allSettled. I need every outcome to build a complete report and retry selectively. I store each failed job's original index so I can merge the retry at that position. Poster settles first, but the result at index zero still describes cover. I would verify that the successful cover runs only once.

## Walkthrough, mistakes and manual checks

1. Build the asynchronous mock. 2. Capture every first outcome. 3. Collect the failed jobs with original indexes. 4. Await those retry promises as another batch. 5. Merge outcomes and map to stable report rows. A common error is retrying all jobs or replacing successful results with a shorter retry array. Manual checks: expect cover ready, poster ready, brochure failed; verify empty input returns []; verify success is never retried.

**Alternative:** Wrap each individual job in its own retry loop, then use Promise.all over wrappers that always resolve to status objects. This keeps retry policy local and lets retry work start earlier, but the resulting control flow is less visibly divided into two batches.

## Full working code

### script.js

```js
"use strict";

const jobs = [
  { id: "cover", delay: 80, failures: 0 },
  { id: "poster", delay: 20, failures: 1 },
  { id: "brochure", delay: 40, failures: 2 },
];

function mockExport(job, attempt) {
  // A deterministic mock: each job fails for its configured first attempts.
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (attempt <= job.failures) reject(new Error("Export unavailable"));
      else resolve(job.id + ".pdf");
    }, job.delay);
  });
}

async function runExports(batch, exportFile = mockExport) {
  // map starts all exports immediately; allSettled waits for every outcome.
  // Its results retain input order, even when jobs finish out of order.
  const first = await Promise.allSettled(batch.map(job => exportFile(job, 1)));

  // Keep the original index so retry results can be merged into the right row.
  const failures = batch
    .map((job, index) => ({ job, index }))
    .filter(({ index }) => first[index].status === "rejected");

  // Only failed jobs get one more attempt. An empty array also resolves safely.
  const retries = await Promise.allSettled(
    failures.map(({ job }) => exportFile(job, 2)),
  );

  const final = [...first];
  failures.forEach(({ index }, retryIndex) => {
    // Replace the corresponding result, preserving successful first attempts.
    final[index] = retries[retryIndex];
  });

  // Produce a consistent report without exposing promise result internals.
  return final.map((result, index) => ({
    id: batch[index].id,
    status: result.status === "fulfilled" ? "ready" : "failed",
    detail: result.status === "fulfilled" ? result.value : result.reason.message,
  }));
}

runExports(jobs).then(report => console.table(report));
```
