# React Task 65 — Ordered interview-slot shortlist

**Difficulty:** Junior+  
**Main topic:** selection limits and derived ordered data  
**Supporting topics:** controlled checkboxes, immutable arrays, child callbacks, conditional rendering

## Scenario and requirements
A candidate must choose exactly three interview slots. Selection order determines preference priority. Selected options remain removable after the limit is reached, while unselected options become disabled. Saving is allowed only with exactly three choices.

**Done when:** state stores only ordered IDs; checkbox state and priority are derived; additions/removals are immutable; selection changes clear confirmation; missing IDs are safely filtered.  
**Edge cases:** fourth choice; removing the first priority; submitting fewer than three; changing after submission.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- Why does an array suit ordered selection better than a Set?
- How do you keep selected boxes enabled at the limit?
- Which values are state and which are derived?
- Why guard the submit handler even when the button is disabled?

## Candidate answer
“I will store only selected IDs in order. Inclusion controls `checked`, the index controls priority, and mapping IDs back to slots creates the summary. At the limit I will disable only unselected options so choices remain removable. The submit handler repeats the validity guard because UI disabled state is not a business-rule boundary.”

## Breakdown, mistakes, checks, alternative
Toggle by `filter` or spread, derive index and disabled state, map ordered IDs to objects, guard submission, and clear stale confirmation. Avoid storing duplicated slot objects, disabling selected boxes, mutating with `push`, or using array indexes as React keys.

**Alternative:** a Set gives convenient uniqueness but does not communicate preference order as clearly. Use it when selections are unordered.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 14 release](../../releases/2026-12-14.md).
