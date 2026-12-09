# Task 61 — Shipment history analyzer

**Difficulty:** Junior+  
**Main topic:** `findLast`, `findLastIndex`, and `at`  
**Supporting topics:** optional chaining, nullish coalescing, derived data, DOM lists

## Scenario and requirements
Build a shipment dashboard that shows the latest event, latest successful event, latest failure position, and whether manual attention is required. The source event arrays must stay unchanged.

**Done when:** empty history is handled; the newest matching events are found from the end; the timeline shows failures; source data is not reversed or sorted.  
**Edge cases:** empty events; no failures; final event is a failure; failure followed by recovery.  
**Time:** 35–50 minutes.

## Interview hints — how to reason
- Is “current” the last element or the last successful element?
- What is the sentinel returned by `findLastIndex` when nothing matches?
- Why is `?? null` more precise than `|| null` here?
- Does `findLast` mutate the array?

## Candidate answers
“I will derive four values from the event history instead of storing duplicate state. `at(-1)` expresses the current event. `findLast` searches from the newest event and returns the event object, while `findLastIndex` gives a position or `-1`. I will test an empty history, a recovered shipment, and a shipment whose last event failed.”

## Breakdown, mistakes, checks, alternative
1. Keep analysis in a pure function.
2. Use explicit `null` for missing event objects and preserve `-1` for no failure.
3. Render the returned summary and timeline separately.

Common mistakes: confusing `findLast` with `findLastIndex`; treating index `0` as false; reversing the original array; accessing `.status` before checking for no event.

**Alternative:** loop backward and collect missing results. This supports older browsers and can stop early, but has more control flow. Use it when your target does not support ES2023 `findLast`/`findLastIndex`.

## Working files
Open `index.html`. The full commented solution is in `script.js` and in the [December 9 release](../../releases/2026-12-09.md).
