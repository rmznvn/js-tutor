# React Task 70 — Inline Project Estimate Editor

**Difficulty:** junior+ → early middle  
**Main topic:** local draft state versus committed parent state  
**Supporting topics:** controlled inputs, lifting state, immutable updates, derived totals, conditional rendering

## Conditions

### User scenario

A project-planning screen shows estimate items. Each row can enter edit mode, change its hour estimate, save to the parent list, or cancel without changing the committed value.

### Completion criteria

- Each row manages edit mode and a controlled draft input locally.
- Save sends `id` and validated hours to the parent, which updates immutably.
- Cancel restores the committed prop; total hours and largest item update only after Save.

### Edge cases

- Empty draft cannot be saved
- Zero is valid; negative and non-finite values are invalid
- Cancel after typing must restore the latest committed value

**Estimated time:** 45–60 minutes

## How to reason — interviewer questions

- Why keep the draft in the row but the item list in the parent?
- Why copy the prop into the draft when editing starts?
- How do you update one object without mutating the array?
- Why use optional chaining and `??` for the largest-item label?

## Example candidate answers

- The parent owns committed project data because totals depend on every row. A temporary input belongs to the row because typing should not change totals before Save.
- Props can change after a previous save. Copying `item.hours` when editing starts guarantees the draft begins from the latest committed value.
- I map over the latest array and create a new object only for the matching id. Other objects keep their references, which also makes the change easy for React to identify.
- An empty list has no largest object. `longestItem?.title ?? "No estimate items"` safely handles that absence without confusing a valid empty string with a missing value.

## Step-by-step breakdown

1. Keep the committed array in `App`.
2. Give each keyed row local `isEditing` and string draft state.
3. Convert and validate only when saving.
4. Lift the save event and derive totals from committed items.

### Common mistakes

- Updating the parent on every keystroke when Cancel is required.
- Using `if (!hours)` and accidentally rejecting zero.
- Mutating `item.hours` directly.

### Manual checks

- Edit 12 to 15 but do not save: total remains unchanged.
- Cancel: the row returns to 12.
- Save 15: the row and total update; save 0 and confirm it is accepted.

### Alternative

Store one `editingId` and one draft in the parent. That guarantees only one row can be edited at a time and centralizes form state, but it couples the parent more tightly to row UI. Local row state is cleaner when simultaneous edits are allowed.

## Full working code

### `src/App.jsx`

```jsx
import { useState } from "react";

const initialItems = [
  { id: 1, title: "Discovery workshop", hours: 4 },
  { id: 2, title: "Checkout prototype", hours: 12 },
  { id: 3, title: "Accessibility review", hours: 6 },
];

function EstimateRow({ item, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftHours, setDraftHours] = useState(String(item.hours));

  function startEditing() {
    setDraftHours(String(item.hours));
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftHours(String(item.hours));
    setIsEditing(false);
  }

  function saveEditing() {
    const hours = Number(draftHours);
    if (!Number.isFinite(hours) || hours < 0) return;
    onSave(item.id, hours);
    setIsEditing(false);
  }

  return (
    <li>
      <strong>{item.title}</strong>{" "}
      {isEditing ? (
        <>
          <input aria-label={`Hours for ${item.title}`} type="number" min="0" step="0.5" value={draftHours} onChange={event => setDraftHours(event.target.value)} />
          <button onClick={saveEditing} disabled={draftHours.trim() === "" || Number(draftHours) < 0}>Save</button>
          <button onClick={cancelEditing}>Cancel</button>
        </>
      ) : (
        <><span>{item.hours} hours</span> <button onClick={startEditing}>Edit</button></>
      )}
    </li>
  );
}

export default function App() {
  const [items, setItems] = useState(initialItems);

  const totalHours = items.reduce((sum, item) => sum + item.hours, 0);
  const longestItem = items.length ? items.reduce((longest, item) => item.hours > longest.hours ? item : longest) : null;

  function handleSave(id, hours) {
    setItems(current => current.map(item => item.id === id ? { ...item, hours } : item));
  }

  return (
    <main>
      <h1>Project estimate</h1>
      <p>Total: <strong>{totalHours} hours</strong></p>
      <p>Largest item: {longestItem?.title ?? "No estimate items"}</p>
      <ul>{items.map(item => <EstimateRow key={item.id} item={item} onSave={handleSave} />)}</ul>
    </main>
  );
}

```
