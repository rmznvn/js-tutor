# Localization coverage report

## Conditions

Strong junior+ · 25–35 min

**Topics:** Object.entries, optional/missing values, string validation, rounding; supporting: immutability and loops.

A product has a base English dictionary: welcome, checkout, help. Spanish has valid welcome/help, a blank checkout, and an obsolete key. French has valid welcome, absent checkout, and null help. For each locale, report missing base keys, resolved UI strings using the English fallback, and percentage coverage rounded to whole percent. Ignore locale-only keys, trim valid translations, and do not change dictionaries.

**Edge cases:** Blank strings and null count as missing; inherited properties are not translations; an empty base dictionary has 100% coverage.

## How to reason — interviewer questions

Which dictionary defines required keys? Why isn't ?? alone enough? What does Object.entries return? How do you handle zero required keys?

## Example first-person candidate answers

> I iterate the base entries because those keys define the contract, while old locale-only keys are irrelevant. Nullish coalescing alone would accept blank strings, so I check the value type and trimmed content. I build new results instead of mutating the locale. I explicitly return 100% for zero required keys to avoid dividing by zero, and test that the original Spanish checkout is still a space.

## Walkthrough, mistakes and manual checks

1. Extract required key/value pairs. 2. Inspect own locale properties and validate their strings. 3. Build a missing list and resolved dictionary simultaneously. 4. Derive coverage, then map over locales. Avoid counting obsolete keys or using truthiness without trimming; do not overwrite the source. Checks: Spanish 67%, French 33%; no base keys 100%; inherited or whitespace-only translations fall back.

**Alternative:** Use reduce to accumulate the report. That fits a compact one-pass transformation, but for...of makes the two branches and the index-free iteration easy to read and debug.

## Full working code

### script.js

```js
"use strict";

const base = { welcome: "Welcome", checkout: "Checkout", help: "Help" };
const translations = {
  es: { welcome: "Hola", checkout: " ", help: "Ayuda", obsolete: "Old" },
  fr: { welcome: "Bienvenue", help: null },
};

function auditLocale(source, locale = {}) {
  // The base dictionary determines required keys. Ignore extras in the locale.
  const entries = Object.entries(source);
  const missing = [];
  const resolved = {};

  for (const [key, fallback] of entries) {
    // A valid translation is a non-blank string; trim removes outer whitespace.
    const value = Object.hasOwn(locale, key) ? locale[key] : undefined;
    if (typeof value === "string" && value.trim() !== "") {
      resolved[key] = value.trim();
    } else {
      missing.push(key);
      // Keep the key usable in the UI while recording the translation gap.
      resolved[key] = fallback;
    }
  }

  // With no required keys the locale is complete by definition; avoid 0/0.
  const coverage = entries.length
    ? Math.round((entries.length - missing.length) / entries.length * 100)
    : 100;

  return { missing, resolved, coverage };
}

// Each locale gets its own fresh result; source dictionaries remain unchanged.
const report = Object.entries(translations).map(([locale, dictionary]) => ({
  locale,
  ...auditLocale(base, dictionary),
}));

console.log(report);
```
