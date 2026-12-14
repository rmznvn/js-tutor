# Task 65 — Multi-leg travel connection analyzer

**Difficulty:** Junior+  
**Main topic:** `every`, `some`, and non-mutating sorting  
**Supporting topics:** date arithmetic, `at`, `slice`, `map`, compatibility fallback, DOM rendering

## Scenario and requirements
Analyze multi-leg trips. Sort legs chronologically without mutating input, validate every date and leg direction, calculate layovers, flag connections shorter than 45 minutes, and show total journey duration.

**Done when:** empty trips and invalid dates return structured failures; source order stays unchanged; every connection is derived; unsafe connections are identified; modern `toSorted` has a compatible fallback.  
**Edge cases:** empty trip; invalid date; arrival before departure; exactly 45-minute connection.  
**Time:** 55–70 minutes.

## Interview hints — how to reason
- Which validation applies to every leg and which asks whether any leg fails?
- Why must validation happen before date subtraction?
- Does `sort` mutate? Does `toSorted`?
- How many connections exist for N travel legs?
- Why divide milliseconds by 60,000?

## Candidate answer
“I will first create a sorted copy. `every` verifies that all dates are valid, while `some` expresses whether any leg has reversed times. For N legs there are N−1 connections, so I will map all legs except the final one. Date subtraction returns milliseconds, which I will convert to minutes.”

## Breakdown, mistakes, checks, alternative
Handle empty input, sort safely, validate all dates, reject reversed legs, derive adjacent gaps, then calculate first-to-last duration. Mistakes: sorting source data, calculating with invalid dates, off-by-one connection loops, or treating exactly 45 minutes as unsafe.

**Alternative:** a single `for` loop can validate and calculate gaps together with early exit. It is efficient but mixes responsibilities; the array-method version exposes each reasoning step.

## Working files
Open `index.html`. The full commented solution is in `script.js` and the [December 14 release](../../releases/2026-12-14.md).
