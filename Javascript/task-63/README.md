# Task 63 — Document review assignment audit

**Difficulty:** Junior+  
**Main topic:** choosing `Map` and `Set`  
**Supporting topics:** destructuring, array transformations, early returns, DOM creation

## Scenario and requirements
Audit document-review assignments. Ignore identical duplicate rows, detect a document assigned to two different reviewers, report unknown document IDs, list unassigned documents, and calculate each reviewer's unique workload.

**Done when:** valid IDs use a `Set`; accepted owners and reviewer workloads use `Map`; duplicate rows do not inflate counts; input arrays are unchanged.  
**Edge cases:** identical duplicate; conflicting reviewer; unknown document; no assignments.  
**Time:** 50–65 minutes.

## Interview hints — how to reason
- Which lookups need keys and values, and which only need membership?
- Why is a reviewer workload value itself a `Set`?
- At what point should an invalid or conflicting row stop processing?
- How do you convert a `Map` into renderable data?

## Candidate answer
“I will use a `Set` for valid document IDs because I only need membership. A `Map` will connect a document ID to its accepted reviewer, and another `Map` will connect each reviewer to a `Set` of document IDs. The nested Set makes repeated identical rows idempotent. I will return plain arrays for rendering and verify duplicates, conflicts, invalid IDs, and unassigned documents.”

## Breakdown, mistakes, checks, alternative
1. Build the valid-ID Set. 2. Walk assignments once. 3. Reject unknown IDs. 4. Detect ownership conflicts before accepting a row. 5. Add accepted IDs to reviewer Sets. 6. derive unassigned documents and render sections.

Common mistakes: using one plain object for arbitrary keys; counting assignment rows rather than unique documents; overwriting the first owner before recording a conflict; mutating the source assignments.

**Alternative:** use plain objects plus arrays. This works for JSON serialization, but requires more manual membership and deduplication logic. `Map` and `Set` state the intended data relationships directly.

## Working files
Open `index.html`. The full commented solution is in `script.js` and the [December 11 release](../../releases/2026-12-11.md).
