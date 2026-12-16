# Task 67 — Applicant pipeline grouping report

**Difficulty:** Junior+  
**Main topic:** array grouping and compatibility fallbacks  
**Supporting topics:** normalization, `reduce`, `Object.entries`, `toSorted`, averages, DOM rendering

## Scenario and requirements
Normalize inconsistent applicant stages, group applicants by stage, sort each group by score without mutation, calculate group averages, and render the pipeline. Empty stages become `unassigned`.

**Done when:** stage normalization creates new objects; grouping uses `Object.groupBy` when available and a safe fallback otherwise; source data is not sorted/mutated; groups and candidates have deterministic order.  
**Edge cases:** blank stage; different capitalization; one-person group; empty input.  
**Time:** 50–65 minutes.

## Interview hints — how to reason
- Why normalize before grouping?
- What does `Object.groupBy` return?
- Why use `Object.create(null)` in the fallback?
- Which sorting method mutates, and what fallback preserves input?
- How do you avoid dividing by zero?

## Candidate answer
“I will normalize stages first so equivalent values share one key. I will feature-detect `Object.groupBy`, then fall back to `reduce` with a prototype-free object. Each group is sorted using `toSorted` or spread plus `sort`. Since only non-empty groups are created, average division has a nonzero denominator; empty overall input simply produces no sections.”

## Breakdown, mistakes, checks, alternative
Normalize, group, convert entries, sort copies, calculate averages, then render. Avoid grouping raw strings, sorting original arrays, assuming modern APIs exist everywhere, or using inherited object keys in an unrestricted grouping fallback.

**Alternative:** a `Map` safely accepts arbitrary keys and preserves insertion order. It is ideal when groups continue changing; a plain grouped object is convenient for this static report.

## Working files
Open `index.html`. The full commented solution is in `script.js` and the [December 16 release](../../releases/2026-12-16.md).
