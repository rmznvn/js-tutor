# React Task 62 — Feature priority voting board

**Difficulty:** Junior+ / early Middle  
**Main topic:** immutable nested updates and lifting callbacks  
**Supporting topics:** derived sorting, reusable controlled child, object methods, functional state update

## Scenario and requirements
Let three team members score product features from 1–5. Switching the active voter reveals that person’s score. A score of zero removes the vote. Rank features by average without mutating state.

**Done when:** votes are stored per voter; previous voters’ scores remain; nested objects and the array are copied; averages and ranking are derived; zero votes show `0.0`.  
**Edge cases:** no votes; removing a vote; tied averages; voter switching.  
**Time:** 55–75 minutes.

## Interview hints — how to reason
- What shape makes lookup by voter simple?
- Which levels must be copied for an immutable update?
- Why use the functional form of `setFeatures`?
- Why sort a copy rather than the state array?

## Candidate answers
“I will keep each feature’s votes in an object keyed by voter name. Updating one vote requires a new array, a new matching feature, and a new nested votes object. I will use a functional update because the next value depends on current state. Average and ranking are derived; I will sort a copy so React state is not mutated.”

## Breakdown, mistakes, checks, alternative
Create the controlled score child, update one nested vote, calculate an empty-safe average, and sort a copied array. Common mistakes: mutating `feature.votes`, deleting from state directly, dividing by zero, and using in-place `sort` on state.

**Alternative:** store votes as an array of `{ voter, score }`. It is convenient for ordered history and duplicate records, while an object is simpler for exactly one current score per voter.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 9 release](../../releases/2026-12-09.md).
