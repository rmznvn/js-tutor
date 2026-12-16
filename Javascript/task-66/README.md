# Task 66 — Non-mutating API profile sanitizer

**Difficulty:** Junior+  
**Main topic:** object references, mutation, and nested copying  
**Supporting topics:** spread, optional chaining, `??`, strings, arrays, `Object.entries`

## Scenario and requirements
Normalize profiles received from an API while preserving the original data. Trim names, lowercase emails and tags, remove empty tags, replace missing phone with a fallback, and default an empty theme to `system`. Return new references for the root and every changed nested object/array.

**Done when:** originals remain byte-for-byte unchanged; nested changed structures are copied; missing phone is safe; the interface compares references.  
**Edge cases:** null phone; empty tags; whitespace theme; mixed-case email.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- Does JavaScript pass an object itself or a value containing a reference?
- What is the difference between mutating a referenced object and reassigning the local parameter?
- Why is root spread alone insufficient?
- Which nested levels are changed and therefore need new references?

## Candidate answer
“JavaScript passes arguments by value; for an object, that value is a reference. Mutating through the local reference changes the caller’s object, while reassigning the local parameter does not replace the caller’s variable. I will copy the root plus contact, preferences, and tags because each is changed. I will compare references and render both JSON values to verify the source stayed unchanged.”

## Breakdown, mistakes, checks, alternative
Identify every changed path, normalize primitive values, copy changed nested structures, and compare references. Common mistakes: shallow-copying only the root, calling `trim` on null, filtering before trimming, or using JSON cloning without understanding its type limitations.

**Output-prediction checkpoint:** after `function f(value) { value.name = "X"; value = {}; }`, the caller sees the name mutation but its variable still references the original object.

**Alternative:** `structuredClone` creates a deep copy for supported types and is useful when most of a large graph changes. Targeted copying is clearer and cheaper when only known branches change.

## Working files
Open `index.html`. The full commented solution is in `script.js` and the [December 16 release](../../releases/2026-12-16.md).
