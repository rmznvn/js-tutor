# React Task 63 — Weighted course grade calculator

**Difficulty:** Junior+  
**Main topic:** controlled numeric inputs and derived state  
**Supporting topics:** immutable array updates, `every`, `reduce`, conditional rendering, reusable child callbacks

## Scenario and requirements
Create a grade calculator for weighted assignments. Inputs must allow temporary empty values, validate grades from 0 to 100, and show a weighted percentage and letter grade only when every value is complete and valid.

**Done when:** input values remain controlled strings; one assignment is updated immutably; validity and total are derived; zero is accepted; empty and invalid values do not produce a result.  
**Edge cases:** empty input; zero; negative value; value above 100.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- Why can storing numeric input as a number make clearing it awkward?
- Which state is essential and which values are derived?
- Why is `every` suitable before `reduce`?
- How do you update one object without mutating the array?

## Candidate answer
“I will store the raw input string because a controlled number input needs to represent the empty string. I will convert only for validation and calculation. `every` proves all values are present and in range before `reduce` calculates the weighted total. The update maps the array and copies only the matching assignment. I will specifically test zero because it is valid but falsy.”

## Breakdown, mistakes, checks, alternative
Create the reusable row, update one grade immutably, derive completeness, calculate the weighted total, then derive the letter. Avoid rejecting zero with a truthy check, storing the total as state, or converting an empty string too early (`Number("")` is zero).

**Alternative:** keep a separate errors object. That helps large forms or submit-time validation, but local derived validation is simpler for three independent fields.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 11 release](../../releases/2026-12-11.md).
