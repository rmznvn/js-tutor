# React Task 73 — Meeting Agenda Editor

**Difficulty:** junior+ → early middle  
**Main topic:** immutable array reordering  
**Supporting topics:** controlled forms, functional updates, stable keys, derived totals

## Conditions

### User scenario

A meeting organizer adds agenda topics, removes them, and moves them up or down while the total planned duration updates automatically.

### Completion criteria

- Add a validated title and positive duration.
- Move an item by swapping positions in a copied array.
- Disable movement beyond list boundaries.
- Remove by ID and derive total minutes from the list.

### Edge cases

- Empty or whitespace-only title
- Zero, negative, empty, or invalid duration
- First item cannot move up and last item cannot move down
- Removing every item shows an empty state

**Estimated time:** 45–60 minutes

## How to reason — interviewer questions

- Why use the item ID as key even though movement uses indexes?
- Why copy the array before swapping?
- Why use a functional state setter?
- Should total minutes be stored in state?

## Example first-person candidate answers

- The ID represents item identity across reordering. The index is only a temporary position used by the movement command.
- Swapping in the existing array would mutate React state. Copying produces a new reference and preserves immutability.
- The new ordering depends on the latest ordering, so the callback setter avoids stale state.
- The total is derived from agenda items and should be recalculated during render instead of duplicated in state.

## Step-by-step breakdown

1. Keep agenda items and form controls in state.
2. Derive validation and total duration.
3. Append a new item immutably.
4. For movement, calculate the target, copy, swap, and return.
5. Remove using `filter`.

### Common mistakes

- Using the array index as the React key.
- Calling `sort` or `splice` directly on state.
- Storing the total separately.

### Manual checks

- Move the middle item both directions.
- Confirm boundary buttons disable correctly.
- Add a topic and verify the total.
- Remove every topic and verify the empty state.

### Alternative

Store an explicit `order` value and sort a copied array for rendering. That can suit server-persisted ordering, while direct array order is simpler for this local editor.

## Full working code

### `src/App.jsx`

```jsx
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

```
