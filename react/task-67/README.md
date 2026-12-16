# React Task 67 — Reusable email recipient chip editor

**Difficulty:** Junior+ / early Middle  
**Main topic:** lifting state and reusable controlled flows  
**Supporting topics:** local draft state, parent callbacks, normalization, immutable arrays, derived state

## Scenario and requirements
Build reusable To and CC recipient editors. Each child owns its temporary draft/error, while the parent owns accepted recipients. Normalize addresses, reject invalid emails and duplicates across both lists, remove chips, and enable review only when To has a recipient.

**Done when:** accepted lists live in the parent; draft text stays local; duplicates are prevented across categories; updates are immutable; total count is derived; changes clear stale confirmation.  
**Edge cases:** mixed-case duplicate; invalid format; empty To with CC recipients; removing after review.  
**Time:** 55–70 minutes.

## Interview hints — how to reason
- Which state is shared and which state is local?
- Why must duplicate validation see both lists?
- Why normalize before checking uniqueness?
- What makes the same child component reusable for To and CC?

## Candidate answer
“I will keep accepted recipients in the parent because both editors need cross-list uniqueness. Each RecipientField keeps its draft and immediate error because no sibling needs them. The parent passes current data and add/remove callbacks. I will normalize before validation so uppercase and lowercase versions cannot bypass duplicate checks.”

## Breakdown, mistakes, checks, alternative
Validate and normalize in the child, lift accepted changes, update arrays immutably, derive the combined list, and gate review. Avoid two independent duplicate checks, array mutation, duplicate recipient objects, or presenting the demo as an actual send.

**Alternative:** one parent object `{to, cc}` plus one generic updater reduces handlers. Separate arrays remain clearer while learning data flow.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 16 release](../../releases/2026-12-16.md).
