# Task 60 — Listing moderation rule engine

**Difficulty:** Junior+  
**Main topic:** higher-order functions and closures  
**Supporting topics:** rest parameters, callbacks, `map`, `filter`, string normalization, DOM rendering

## Scenario and requirements
Create a marketplace moderation tool. A configurable rule engine receives validation callbacks. Each callback returns an error string or `null`. Check title, positive finite price, description length, and blocked words. Render all errors or an approval message.

**Done when:** rules are reusable; the engine does not mutate a listing; all failures appear together; an unknown selection is guarded.  
**Edge cases:** blank title; `0`/`NaN` price; multiple failures; blocked word with different case.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- What common return contract lets independent rules work together?
- Which function should capture the configured rules?
- Why is `filter(Boolean)` safe after every rule returns only a string or `null`?
- Predict: when `excludesWords` returns, why can its inner function still read `blockedWords`?

## Candidate answers
“I will make every rule return either one message or `null`, so the engine can treat all callbacks uniformly. `createRuleEngine` uses a rest parameter and returns a validator; that validator closes over its rules. The blocked-word factory creates another closure over its configuration. I will check a valid listing, a listing with several failures, and case-insensitive blocked words.”

## Breakdown, mistakes, checks, alternative
1. Write small rules with one responsibility.
2. Build the closure-based engine and collect results with `map` + `filter`.
3. Find the selected listing and render without `innerHTML` for user-provided messages.

Common mistakes: returning booleans from some rules and strings from others; testing `!price` instead of `Number.isFinite`; stopping after the first error; invoking a callback while configuring the engine.

Manual checks: listing 1 passes; listing 2 reports title; listing 3 reports price and blocked word; listing 4 reports length.

**Alternative:** store rule objects `{ test, message }`. It is more declarative and easier to serialize, but closures are better when a rule needs private configuration such as a blocked-word list.

## Working files
Open `index.html`. The full commented solution is in `script.js` and in the [December 9 release](../../releases/2026-12-09.md).
