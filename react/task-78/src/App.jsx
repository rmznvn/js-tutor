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
