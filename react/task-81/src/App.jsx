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
