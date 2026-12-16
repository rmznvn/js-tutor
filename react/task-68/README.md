# React Task 68 — Flashcard session with key-based reset

**Difficulty:** Junior+  
**Main topic:** component identity and `key` reset  
**Supporting topics:** local vs lifted state, immutable object updates, derived progress, functional updates

## Scenario and requirements
Create a flashcard session. Each card locally controls answer visibility. The parent controls navigation and grades (`known` or `review`). Moving to another card must reset visibility while preserving grades. Show progress and allow reset.

**Done when:** `Flashcard` owns `revealed`; the parent owns index/results; `key={card.id}` gives each card separate identity; grading requires reveal; returning to a card shows its stored grade but starts hidden.  
**Edge cases:** first/last navigation; grading twice; returning to a card; resetting from any position.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- Which state belongs to one mounted card and which spans the session?
- Why does changing `key` reset local state?
- Why store results by stable card ID?
- What happens when a result for the same ID is written again?

## Candidate answer
“I will keep reveal state inside Flashcard because it describes only the mounted card UI. Session navigation and grades belong in the parent. Using the card ID as key tells React that a different card is a different component identity, so local reveal state initializes again. The results object is keyed by stable IDs and an immutable update replaces repeated grades.”

## Breakdown, mistakes, checks, alternative
Separate local/session state, derive counts, update results by computed key, use stable component key, guard navigation, and reset both parent values. Avoid index keys for identity, storing all derived counters, or losing grades when the child remounts.

**Alternative:** lift `revealed` into the parent and reset it inside navigation handlers. That offers explicit control but couples every navigation path to reset logic; key expresses the identity rule directly.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 16 release](../../releases/2026-12-16.md).
