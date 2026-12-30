# Daily check-in streak audit

## Conditions

Strong junior+ · 35–45 min

**Topics:** Date arithmetic, UTC date validation, Set, sorting; supporting: loops, Math.max, invalid data.

A habit tracker receives unordered date-only check-ins. Given Dec 24, 22, 23, 26, 27, a duplicate 27, future Dec 30, invalid Feb 30 and invalid text (all 2026), and reference date 2026-12-27, return distinct valid days, longest consecutive streak, and current streak ending exactly on the reference day. Ignore future and invalid records. Use UTC for date-only values. Reject an invalid reference date.

**Edge cases:** Duplicates count once; an invalid calendar date must not roll into the next month; if reference day is absent current is zero, and an empty array returns all zeros.

## How to reason — interviewer questions

Why use a Set and sorted timestamps? Why not subtract local-midnight dates? How can Date.parse normalize an invalid date? What does current mean when today's check-in is missing?

## Example first-person candidate answers

> I parse strict date-only strings at midnight UTC because consecutive UTC calendar dates differ by 86,400,000 milliseconds. Local dates can be affected by daylight-saving transitions. I round-trip the parsed date back to a YYYY-MM-DD string to catch invalid dates that a parser may normalize. I deduplicate with Set and sort a new array for the longest run. Current uses backward membership checks starting on the given reference date, so it is zero when that day is missing.

## Walkthrough, mistakes and manual checks

1. Validate each date string and round-trip the UTC timestamp. 2. Reject invalid reference date explicitly. 3. Filter invalid and future check-ins, then deduplicate. 4. Sort a copy and count consecutive runs. 5. Walk backwards from the reference date using Set.has. Common mistakes: accepting truthiness instead of checking null (epoch zero is valid), sorting raw invalid inputs, using local time, or treating the latest check-in as current even if it is old. Checks: expected {uniqueDays: 5, longest: 3, current: 2}; empty records; epoch day; leap day; reference day absent.

**Alternative:** Work with validated ISO date strings and advance one day using a UTC Date object instead of timestamps. It is readable for string-based data, but repeated conversions are less direct than a numerical day difference.

## Full working code

### script.js

```js
"use strict";

const dayMs = 86_400_000;
const checkIns = [
  "2026-12-24", "2026-12-22", "2026-12-23",
  "2026-12-26", "2026-12-27", "2026-12-27",
  "2026-12-30", "2026-02-30", "invalid",
];

function parseDay(value) {
  // Require date-only strings and parse in UTC to avoid daylight-saving shifts.
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const time = Date.parse(value + "T00:00:00Z");
  // Round-trip check rejects dates that the parser normalizes, e.g. February 30.
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value) {
    return null;
  }
  return time;
}

function summarizeStreaks(records, asOf) {
  const end = parseDay(asOf);
  if (end === null) throw new Error("Invalid reference date");

  // A Set counts each valid, non-future date exactly once.
  const days = new Set(records.map(parseDay).filter(time => time !== null && time <= end));
  const sorted = [...days].sort((a, b) => a - b);

  let longest = 0;
  let run = 0;
  let previous = null;
  for (const time of sorted) {
    // If a day was skipped, the current consecutive run starts again.
    run = previous !== null && time - previous === dayMs ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = time;
  }

  // This product defines current streak as one ending exactly on asOf.
  let current = 0;
  for (let time = end; days.has(time); time -= dayMs) current++;

  return { uniqueDays: days.size, longest, current };
}

console.log(summarizeStreaks(checkIns, "2026-12-27"));
```
