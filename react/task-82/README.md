# Grant allocation editor with atomic transfers

**Early Middle · 40–50 min**

**Topics:** Main: immutable multi-record updates and invariants. Supporting: controlled selects, numeric validation, find, map, reduce, functional updates.

A grant dashboard allocates $500 Research, $300 Equipment, $200 Training. Choose source and destination and transfer positive whole dollars between distinct categories without exceeding the source. Show current balances and total, always $1000. Keep categories fixed and reset the amount after valid submission. Reject invalid actions without changing balances.

**Edge cases:** Transfer exact source balance leaves zero; equal source/destination rejected; zero, decimal, negative, empty and unaffordable amounts rejected.

**Completion:** All requirements and edge cases pass.

## How to reason — interviewer questions

What is the invariant? Why not update each category through separate state arrays? Which values are derived? How do you prevent stale-source balance updates? Why copy only changed objects?

## Sample candidate answer

I would keep categories in one array and derive the total through reduce. The invariant is that the sum remains $1000 and each category is nonnegative. I would validate the draft before updating, and check the latest source balance inside the functional setter. A single map update subtracts and adds the same amount, so the two changes are atomic from the state model’s perspective. I would create new objects only for the two affected categories and keep other references. I would verify exact-balance transfers and repeated transfers.

## Walkthrough, mistakes and manual checks

Set up draft fields; convert amount and validate whole positive affordable amount, distinct IDs; derive total; use functional updater to recheck source and map both changes; clear amount. Common errors: number coercion of empty input, allowing transfer to self, mutating nested objects or storing total separately. Manual checks $100 Research→Equipment gives 400/400/200; transfer remaining 400 Research→Training leaves 0/400/600; attempt $1 from Research rejected.

**Alternative:** Use an object keyed by category ID for constant-time lookup and immutable property updates. This is convenient with many categories; for a small ordered list map is easier to render and reason about.

Run `npm ci`, then `npm run dev`. `npm run lint` and `npm run build` validate the project.

## Complete solution

### src/App.jsx

```jsx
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
```
