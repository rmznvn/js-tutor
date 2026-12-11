# React Task 64 — Filterable support inbox

**Difficulty:** Junior+  
**Main topic:** combined derived filtering  
**Supporting topics:** controlled inputs, immutable object updates, component callbacks, empty states, derived counters

## Scenario and requirements
Build a support inbox with search by subject/customer, a status filter, global counters, and a “Mark resolved” action. Search and status conditions combine with AND. Counters describe the full source list rather than only visible results.

**Done when:** controls are controlled; filtering is case-insensitive; status updates are immutable; counters update after resolution; a no-results state appears.  
**Edge cases:** spaces-only query; no matches; resolving a visible open ticket while the open filter is active.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- Which values must be state and which can be calculated?
- Should counters use `tickets` or `visibleTickets`?
- Why normalize the query once before filtering?
- What should happen to a resolved card under the open filter?

## Candidate answer
“I will store the source tickets and the two control values. The normalized query, visible list, and counters are derived. Both filter predicates must pass. Resolving a ticket maps the source array and copies the matching object. If the open filter is active, the resolved ticket naturally disappears because the derived list recalculates.”

## Breakdown, mistakes, checks, alternative
Normalize once, combine predicates, derive global counts from source state, lift the resolve callback, and render an empty state. Avoid storing filtered results, mutating a ticket, or calculating global counts from the filtered list.

**Alternative:** create a reusable predicate factory for many filters. It scales better when criteria are dynamic, while direct predicates remain clearer for two controls.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 11 release](../../releases/2026-12-11.md).
