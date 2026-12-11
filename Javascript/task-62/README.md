# Task 62 — Office-local incident timeline

**Difficulty:** Junior+  
**Main topic:** `this` and `bind`  
**Supporting topics:** dates, `Intl.DateTimeFormat`, callbacks, `map`, invalid-date checks, DOM rendering

## Scenario and requirements
An operations dashboard stores incident timestamps in UTC. Let the user choose an office and display every incident in that office's locale and time zone. Each office owns a `formatIncident` method that reads `locale` and `timeZone` through `this`. Safely pass that method to `map` without losing its receiver.

**Done when:** switching offices changes formatted times; `bind` preserves the receiver; an invalid date produces a readable fallback; the incident data is not mutated.  
**Edge cases:** invalid date string; method passed as a callback; shared method implementation used by another office.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- What determines `this` for a regular function?
- What happens if `office.formatIncident` is passed directly to `map`?
- What does `bind` return, and does it call the method immediately?
- Why check `date.getTime()` with `Number.isNaN`?

## Candidate answer
“I will keep each office's locale and time zone on the receiver. A regular method reads them through `this`. Passing the bare method to `map` removes the member-call receiver, so I will create `office.formatIncident.bind(office)`. `bind` returns a new function; it does not execute the method. I will test London, New York, Tokyo, and an invalid timestamp.”

## Breakdown, mistakes, checks, alternative
1. Parse the ISO timestamp into a `Date`. 2. Reject invalid dates. 3. Format with explicit locale and time zone. 4. Bind the selected office before `map`. 5. Render text nodes.

Common mistakes: assuming `this` is where a function was defined; calling `bind` with parentheses on the method result; relying on the computer's local time zone; treating an invalid `Date` as falsy.

**Explain-why checkpoint:** `offices[2].formatIncident = offices[0].formatIncident` copies a function reference. When invoked as `offices[2].formatIncident()`, the receiver is `offices[2]`.

**Alternative:** use a pure function `formatIncident(office, incident)`. It avoids receiver reasoning and is often easier to test. Use the method version when behavior naturally belongs to an object and you deliberately want to practise `this`.

## Working files
Open `index.html`. The full commented solution is in `script.js` and the [December 11 release](../../releases/2026-12-11.md).
