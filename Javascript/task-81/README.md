# Airport baggage carousel display merge

**Strong Junior+ · 35–45 min**

**Topics:** Main: Map, choosing data structures and object references. Supporting: normalization, destructuring, sorting, validation, derived count.

A baggage display receives out-of-order flight updates. Each update has flight (string), at (non-negative integer timestamp), carousel (positive integer or null for unassigned). Normalize trimmed uppercase flight IDs; skip invalid records. Keep latest update for each flight, ties resolved by last valid input. Return { rows, assigned }; rows sorted by flight ID; assigned counts non-null carousels. Input (flight, at, carousel): BA12/100/2, KL8/120/5, BA12/90/1, BA12/130/null, KL8/120/6, AF4/0/3, AF4/150/0. Expected AF4/0/3, BA12/130/null, KL8/120/6; assigned=2. Do not retain input object references.

**Edge cases:** Timestamp zero is valid; carousel zero invalid; equal timestamp last valid wins; null clears assignment; empty array yields zero rows and assigned=0.

**Completion:** All requirements and edge cases pass.

## How to reason — interviewer questions

Why Map instead of an array of all events? How do you handle equal timestamps? Why compare carousel with null? If I store input objects in Map, what happens when the original changes?

## Sample candidate answer

I would use a Map keyed by normalized flight ID to retain one latest record per flight. I would validate each update first so an invalid newer event cannot replace valid data. For equal timestamps I use >= because the last valid arrival wins. I explicitly distinguish null from invalid zero. JavaScript passes values, including object reference values; storing the original object would share it with the caller. Since the output fields are primitives I construct a fresh record. I would change an original record after building the display and verify the snapshot stays unchanged.

## Walkthrough, mistakes and manual checks

Validate fields, normalize ID, get previous record, replace only for newer/equal timestamp, create fresh object, sort a new array of Map values, count assigned rows. Common errors: use > and miss tie rule; reject timestamp zero through truthiness; overwrite before validating; use original object as snapshot. Test sample, empty input, casing, older event and input mutation.

**Alternative:** Use an object created with Object.create(null) keyed by flight. It works for string keys and can be serialized easily, but Map provides direct get/set/values and avoids accidental prototype keys.

Run `node script.js` in this folder.

## Complete solution

### script.js

```js
"use strict";

const updates = [
  { flight: "BA12", at: 100, carousel: 2 },
  { flight: "KL8", at: 120, carousel: 5 },
  { flight: "BA12", at: 90, carousel: 1 },
  { flight: "BA12", at: 130, carousel: null },
  { flight: "KL8", at: 120, carousel: 6 },
  { flight: "AF4", at: 0, carousel: 3 },
  { flight: "AF4", at: 150, carousel: 0 },
];

function buildDisplay(records) {
  // Each flight needs only its most recent valid record.
  const latest = new Map();

  for (const { flight, at, carousel } of records) {
    // Zero is a valid timestamp, but not a carousel number.
    // null explicitly means that no carousel is currently assigned.
    if (typeof flight !== "string" || !flight.trim() ||
        !Number.isInteger(at) || at < 0 ||
        !(carousel === null || (Number.isInteger(carousel) && carousel > 0))) {
      continue;
    }

    const id = flight.trim().toUpperCase();
    const previous = latest.get(id);

    // Replace only if the timestamp is newer or equal.
    // At equal timestamps, the last valid record received wins.
    if (!previous || at >= previous.at) {
      // Create a fresh object rather than keeping the input record reference.
      latest.set(id, { flight: id, at, carousel });
    }
  }

  // Map values become a new array; sort it for predictable display order.
  const rows = [...latest.values()].sort((a, b) => a.flight.localeCompare(b.flight));

  // Derive the number of assigned carousels from the final snapshot.
  const assigned = rows.filter(row => row.carousel !== null).length;
  return { rows, assigned };
}

console.log(buildDisplay(updates));
```
