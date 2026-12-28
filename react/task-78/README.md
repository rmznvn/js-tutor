# Print job page-range planner

## Conditions

Early middle · 40–55 min

**Topics:** Controlled inputs, derived validation, Set deduplication, submitted snapshots, integer money.

A 12-page document costs $0.15 per printed page. The input accepts comma-separated integers or inclusive ranges, for example 1, 3-5, 5. Show sorted unique pages, total cost, and a validation error if any token is invalid. Confirm saves a local receipt snapshot; editing the draft later leaves the last confirmed receipt unchanged. No printing or backend required.

**Edge cases:** Overlap and duplicates count once; reversed or out-of-bounds ranges invalidate the whole draft; blank input allows editing but disables confirmation.

## How to reason — interviewer questions

Why store raw text instead of parsed pages? How do we validate before expanding ranges? Why use Set? Which values are derived and which are historical state?

## Example first-person candidate answers

> I keep the raw text because incomplete range input is a normal editing state. I parse during render with a pure helper and reject invalid tokens before expanding ranges, so the loop is bounded by the document. I use Set because selected page numbers are unique, then sort the new array numerically. Current totals are derived; the last confirmed receipt must be stored because it represents a previous action. I would confirm a valid selection, edit it and check that the receipt stays unchanged.

## Walkthrough, mistakes and manual checks

1. Split by commas and hyphens; the regex ^\d+$ means one or more digits only. 2. Convert and enforce 1 ≤ start ≤ end ≤ pageCount. 3. Add every selected page to a Set and sort. 4. Compute integer cents. 5. Save a snapshot on a valid submit. Avoid accepting partial selections after one invalid token, lexicographic sort, or treating blank as page zero. Checks: 1, 3-5, 5 yields 1, 3, 4, 5 and $0.60; 5-3 and 13 are invalid; blank disables confirm; confirm then edit and inspect the old receipt.

**Alternative:** Show a checkbox for each page and keep selected IDs in state. It eliminates parsing ambiguity and works well for a small document, but a range entry is faster for large consecutive selections.

## Full working code

### src/App.jsx

```jsx
import { useState } from "react";

const pageCount = 12;
const centsPerPage = 15;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function parsePages(raw, max) {
  // A blank selection is valid while editing, but cannot be printed.
  if (!raw.trim()) return { pages: [], error: "" };
  const selected = new Set();

  for (const token of raw.split(",")) {
    // Each comma-separated part is one integer or an inclusive range.
    const parts = token.split("-").map(part => part.trim());
    if (parts.length > 2 || parts.some(part => !/^\d+$/.test(part))) {
      return { pages: [], error: "Use page numbers or ranges, e.g. 1, 3-5." };
    }

    const start = Number(parts[0]);
    const end = Number(parts[1] ?? parts[0]);
    // Reject invalid ranges before looping, including reversed ones.
    if (start < 1 || end < start || end > max) {
      return { pages: [], error: "Pages must be in order and between 1 and " + max + "." };
    }

    for (let page = start; page <= end; page++) selected.add(page);
  }

  // Spread creates a fresh array; numeric sorting never mutates the Set.
  return { pages: [...selected].sort((a, b) => a - b), error: "" };
}

export default function App() {
  const [raw, setRaw] = useState("1, 3-5, 5");
  const [receipt, setReceipt] = useState(null);

  // The parsed pages and price are derived; no synchronization effect needed.
  const { pages, error } = parsePages(raw, pageCount);
  const total = pages.length * centsPerPage;

  function submit(event) {
    event.preventDefault();
    if (error || pages.length === 0) return;
    // Save a snapshot of the accepted job, independent of later draft edits.
    setReceipt({ pages: [...pages], total });
  }

  return (
    <main>
      <h1>Print job planner</h1>
      <p>Document: {pageCount} pages, {money.format(centsPerPage / 100)} per page.</p>
      <form onSubmit={submit}>
        <label>Pages <input value={raw} onChange={event => setRaw(event.target.value)} /></label>
        {error && <p role="alert">{error}</p>}
        <p>Selected: {pages.length ? pages.join(", ") : "None"}</p>
        <p>Total: {money.format(total / 100)}</p>
        <button disabled={Boolean(error) || pages.length === 0}>Confirm print job</button>
      </form>
      {receipt && <p role="status">Last confirmed: pages {receipt.pages.join(", ")} — {money.format(receipt.total / 100)}</p>}
    </main>
  );
}
```
