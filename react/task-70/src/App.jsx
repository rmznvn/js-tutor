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
