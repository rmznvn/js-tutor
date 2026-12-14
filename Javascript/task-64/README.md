# Task 64 — Closure-based submission limiter

**Difficulty:** Junior+ / early Middle  
**Main topic:** closures and retained references  
**Supporting topics:** default parameters, timestamps, `filter`, timers, DOM events

## Scenario and requirements
Protect a client-side contact form from repeated clicks. Create `createAttemptLimiter` that allows three attempts in a rolling ten-second window. It returns `tryAttempt`, `getStatus`, and `reset`, while the attempt records remain private closure state.

**Done when:** expired attempts stop counting; blocked results include a retry delay; reset clears retained records; status updates every second; configuration has defaults.  
**Edge cases:** fourth immediate attempt; attempt exactly after the window; manual reset; elapsed blocked period.  
**Time:** 50–65 minutes.

## Interview hints — how to reason
- Which binding must remain private after the factory returns?
- Why is reassignment needed after `filter`?
- What keeps attempt objects reachable?
- Can code force or predict garbage collection timing?
- Why use `Math.ceil` for displayed retry seconds?

## Candidate answer
“I will return methods that close over one private `attempts` binding. Before every read or write, I will remove records outside the rolling window. Reassigning the array removes the closure’s references to expired records, making them eligible for collection, but the engine decides when collection happens. I will inject timestamps through default parameters so the logic is testable.”

## Breakdown, mistakes, checks, alternative
Prune expired records, reject at the limit, return structured results, expose status/reset, and let the interval refresh only the display. Common mistakes: counting forever, starting one timeout per click, exposing the array, promising immediate GC, or showing zero seconds while still blocked.

**Explain-why checkpoint:** three returned methods share the same lexical binding, even though the factory execution context has finished.

**Alternative:** a class with a private field can provide the same encapsulation. A closure is lighter for one small factory; a class fits many instances with a richer public API.

## Working files
Open `index.html`. The full commented solution is in `script.js` and the [December 14 release](../../releases/2026-12-14.md).
