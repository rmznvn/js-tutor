# Independent equipment inspection checklists

**Junior+ / Early Middle · 40–50 min**

**Topics:** Main: custom hooks (new). Supporting: useState, functional updates, controlled checkboxes, composition, derived counts.

An equipment inspection dashboard shows Workstation (Clean work surface, Check safety guard, Verify serial label) and Tool kit (Count tools, Inspect case). Implement useChecklist(items) for fixed item lists, returning selection, toggle, selectAll, clear and count. Each panel supports toggling, select all, clear, progress and completion. Parent shows combined count out of five. IDs a/b are intentionally shared between lists, but selection must remain independent.

**Edge cases:** Same ID in different lists must not share selection; repeatedly selecting all must not duplicate IDs; empty list shows no items and no completion.

**Completion:** All requirements and edge cases pass.

## New concept

A custom hook is a function whose name begins with use and which calls React hooks. Example: `function useCounter() { const [count, setCount] = useState(0); return { count, increment: () => setCount(c => c + 1) }; }`. Call hooks at the top level, unconditionally. Two calls to useCounter create independent state cells; custom hooks share logic, not state. No additional React hook is required.

## How to reason — interviewer questions

Why extract a hook rather than reuse only a UI component? Does invoking the same hook twice share state? What does state contain? How do you prevent duplicates? How can the parent calculate progress?

## Sample candidate answer

I would extract the repeated selection logic into a custom hook and keep presentation in Checklist. I would call the hook twice at the top level of App so each panel has independent state and the parent can derive combined progress. I would store only selected IDs; toggle uses a functional update because it depends on the previous selection. selectAll replaces the selection with the fixed list of IDs, which avoids duplicates, and count is derived. I would toggle ID a in one panel and verify the other panel stays unchanged.

## Walkthrough, mistakes and manual checks

Build hook state and actions; derive count; build reusable controlled checkbox panel; call hook twice in App; sum progress. Common mistakes: global selection, conditional hook calls, separate count state, mutating arrays. Manual checks: start 0/5, workstation select all ->3/5, kit toggle one ->4/5, clear workstation ->1/5; empty panel no completion.

**Alternative:** Put selection state inside each Checklist instead of a custom hook for an isolated panel. The parent would need callbacks or lifting to compute shared progress. The custom hook keeps that aggregate accessible while sharing logic.

Run `npm ci`, then `npm run dev`. `npm run lint` and `npm run build` validate the project.

## Complete solution

### src/App.jsx

```jsx
import { useState } from "react";

const benches = [
  { id: "a", name: "Clean work surface" },
  { id: "b", name: "Check safety guard" },
  { id: "c", name: "Verify serial label" },
];
const kits = [
  { id: "a", name: "Count tools" },
  { id: "b", name: "Inspect case" },
];

// A custom hook encapsulates stateful logic. Every call owns its own state.
function useChecklist(items) {
  const [checked, setChecked] = useState([]);

  function toggle(id) {
    // Ignore unknown IDs and use the latest selection for each update.
    if (!items.some(item => item.id === id)) return;
    setChecked(current =>
      current.includes(id)
        ? current.filter(value => value !== id)
        : [...current, id]
    );
  }

  // Select all using the current list of valid IDs; clear with a new array.
  function selectAll() {
    setChecked(items.map(item => item.id));
  }
  function clear() {
    setChecked([]);
  }

  // Derive counts from the current selection; no second counter state.
  const count = items.filter(item => checked.includes(item.id)).length;
  return { checked, toggle, selectAll, clear, count };
}

function Checklist({ title, items, checklist }) {
  const { checked, toggle, selectAll, clear, count } = checklist;
  return (
    <section>
      <h2>{title}</h2>
      <p>{count} / {items.length} complete</p>
      {/* Avoid treating an empty checklist as a completed inspection. */}
      {items.length > 0 && count === items.length && <p>Inspection complete</p>}
      <button onClick={selectAll} disabled={count === items.length}>Select all</button>{" "}
      <button onClick={clear} disabled={count === 0}>Clear</button>
      {items.length === 0 && <p>No inspection items.</p>}
      <ul>{items.map(item => (
        <li key={item.id}>
          <label>
            <input type="checkbox" checked={checked.includes(item.id)}
              onChange={() => toggle(item.id)} />
            {item.name}
          </label>
        </li>
      ))}</ul>
    </section>
  );
}

export default function App() {
  // Even shared item IDs do not share state across these two hook calls.
  const bench = useChecklist(benches);
  const kit = useChecklist(kits);

  return (
    <main>
      <h1>Equipment inspection checklists</h1>
      <p>Total: {bench.count + kit.count} / {benches.length + kits.length}</p>
      <Checklist title="Workstation" items={benches} checklist={bench} />
      <Checklist title="Tool kit" items={kits} checklist={kit} />
    </main>
  );
}
```
