import { useState } from "react";

const initialAgenda = [
  { id: 1, title: "Project context", minutes: 10 },
  { id: 2, title: "Prototype review", minutes: 20 },
  { id: 3, title: "Decisions and owners", minutes: 15 },
];

function AgendaItem({ item, index, totalItems, onMove, onRemove }) {
  return (
    <li>
      <strong>{index + 1}. {item.title}</strong> — {item.minutes} min
      <button onClick={() => onMove(index, -1)} disabled={index === 0}>Move up</button>
      <button onClick={() => onMove(index, 1)} disabled={index === totalItems - 1}>Move down</button>
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

export default function App() {
  const [agenda, setAgenda] = useState(initialAgenda);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("15");

  const totalMinutes = agenda.reduce((sum, item) => sum + item.minutes, 0);
  const parsedMinutes = Number(minutes);
  const canAdd = title.trim() && Number.isFinite(parsedMinutes) && parsedMinutes > 0;

  function handleAdd(event) {
    event.preventDefault();
    if (!canAdd) return;

    setAgenda(current => [
      ...current,
      { id: crypto.randomUUID(), title: title.trim(), minutes: parsedMinutes },
    ]);
    setTitle("");
    setMinutes("15");
  }

  function handleMove(fromIndex, direction) {
    setAgenda(current => {
      const targetIndex = fromIndex + direction;
      if (targetIndex < 0 || targetIndex >= current.length) return current;

      // Copy before swapping so React receives a new array reference.
      const next = [...current];
      [next[fromIndex], next[targetIndex]] = [next[targetIndex], next[fromIndex]];
      return next;
    });
  }

  function handleRemove(id) {
    setAgenda(current => current.filter(item => item.id !== id));
  }

  return (
    <main>
      <h1>Meeting agenda editor</h1>
      <p>{agenda.length} items · {totalMinutes} minutes</p>

      <form onSubmit={handleAdd}>
        <label>Topic <input value={title} onChange={event => setTitle(event.target.value)} /></label>
        <label>Minutes <input type="number" min="1" value={minutes} onChange={event => setMinutes(event.target.value)} /></label>
        <button disabled={!canAdd}>Add topic</button>
      </form>

      {agenda.length ? (
        <ol>
          {agenda.map((item, index) => (
            <AgendaItem key={item.id} item={item} index={index} totalItems={agenda.length} onMove={handleMove} onRemove={handleRemove} />
          ))}
        </ol>
      ) : <p>The agenda is empty.</p>}
    </main>
  );
}
