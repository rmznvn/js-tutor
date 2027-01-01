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
