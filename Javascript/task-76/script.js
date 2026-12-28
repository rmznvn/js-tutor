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
