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
