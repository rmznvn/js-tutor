import { useState } from "react";

const initial = [
  { id: "research", name: "Research", amount: 500 },
  { id: "equipment", name: "Equipment", amount: 300 },
  { id: "training", name: "Training", amount: 200 },
];

export default function App() {
  const [categories, setCategories] = useState(initial);
  const [from, setFrom] = useState("research");
  const [to, setTo] = useState("equipment");
  const [rawAmount, setRawAmount] = useState("");

  // Keep the draft as text; convert it only for validation/calculation.
  const amount = Number(rawAmount);
  const source = categories.find(item => item.id === from);

  // Currency is represented as whole dollars in this exercise.
  // Empty, fractional, negative and unaffordable transfers are rejected.
  const valid = from !== to && /^\d+$/.test(rawAmount.trim()) &&
    Number.isSafeInteger(amount) && amount > 0 &&
    source !== undefined && amount <= source.amount;

  // The total is derived from the current allocation, not separately stored.
  const total = categories.reduce((sum, item) => sum + item.amount, 0);

  function transfer(event) {
    event.preventDefault();
    if (!valid) return;

    setCategories(current => {
      // Recheck the latest source balance inside the functional update.
      const currentSource = current.find(item => item.id === from);
      if (!currentSource || currentSource.amount < amount) return current;

      // Update both affected records in a single immutable operation.
      // All other objects can safely keep their existing references.
      return current.map(item => {
        if (item.id === from) return { ...item, amount: item.amount - amount };
        if (item.id === to) return { ...item, amount: item.amount + amount };
        return item;
      });
    });
    setRawAmount("");
  }

  return (
    <main>
      <h1>Grant allocation editor</h1>
      <p>Total allocated: ${total}</p>
      <ul>{categories.map(item => <li key={item.id}>{item.name}: ${item.amount}</li>)}</ul>
      <form onSubmit={transfer}>
        <label>From <select value={from} onChange={event => setFrom(event.target.value)}>
          {categories.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <label>To <select value={to} onChange={event => setTo(event.target.value)}>
          {categories.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <label>Amount ($) <input inputMode="numeric" value={rawAmount}
          onChange={event => setRawAmount(event.target.value)} /></label>
        {!valid && rawAmount && <p role="status">Choose different categories and an affordable positive whole-dollar amount.</p>}
        <button disabled={!valid}>Transfer</button>
      </form>
    </main>
  );
}
