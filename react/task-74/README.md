# React Task 74 — Laptop Comparison Shortlist

**Difficulty:** confident junior+  
**Main topic:** constrained selection and derived collections  
**Supporting topics:** functional updates, conditional rendering, lists, accessibility, `Intl.NumberFormat`

## Conditions

### User scenario

A shopping interface lets users select up to three laptops and displays the selected products in a comparison table.

### Completion criteria

- Store only selected product IDs.
- Add and remove IDs immutably.
- Prevent a fourth selection while still allowing selected products to be removed.
- Derive selected product objects and render an accessible comparison table.

### Edge cases

- No selected products
- Exactly three selected products
- A selected product remains removable when the limit is reached
- An unknown ID is ignored by the derived collection

**Estimated time:** 40–55 minutes

## How to reason — interviewer questions

- Why store IDs rather than duplicate product objects?
- Why is the disabled condition different for selected and unselected cards?
- Why use a functional update?
- What does `aria-pressed` communicate?

## Example first-person candidate answers

- IDs are the minimal source of truth; product details remain in the canonical catalog and cannot become stale in selection state.
- At the limit, new selections must stop, but selected cards must remain enabled so the user can remove them.
- The next selection depends on the current array and must handle rapid interactions safely.
- `aria-pressed` exposes the toggle state to assistive technology.

## Step-by-step breakdown

1. Keep the catalog outside the component and IDs in state.
2. Derive selected products from the catalog.
3. Handle removal, limit rejection, and addition in one functional update.
4. Calculate per-card disabled and pressed states.
5. Render the selected objects in a table.

### Common mistakes

- Storing copied products in state.
- Disabling every card when the limit is reached.
- Mutating selected IDs with `push` or `splice`.

### Manual checks

- Select three products and verify remaining Compare buttons disable.
- Remove one selected product and verify other cards enable.
- Remove all and verify the empty comparison message.

### Alternative

Use a `Set` of IDs for direct membership checks. Arrays are simpler to serialize and preserve selection order, which the comparison table uses here.

## Full working code

### `src/App.jsx`

```jsx
import { useState } from "react";

const laptops = [
  { id: 1, name: "Air 13", price: 999, weight: 1.24, ram: 16, battery: 18 },
  { id: 2, name: "Studio 14", price: 1399, weight: 1.55, ram: 32, battery: 14 },
  { id: 3, name: "Work Pro 16", price: 1799, weight: 2.1, ram: 32, battery: 20 },
  { id: 4, name: "Travel Lite", price: 849, weight: 1.1, ram: 16, battery: 12 },
];

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function LaptopCard({ laptop, selected, disabled, onToggle }) {
  return (
    <article>
      <h2>{laptop.name}</h2>
      <p>{priceFormatter.format(laptop.price)} · {laptop.ram} GB RAM · {laptop.weight} kg</p>
      <button onClick={() => onToggle(laptop.id)} disabled={disabled} aria-pressed={selected}>
        {selected ? "Remove from comparison" : "Compare"}
      </button>
    </article>
  );
}

export default function App() {
  const [selectedIds, setSelectedIds] = useState([]);
  const selectedLaptops = selectedIds.map(id => laptops.find(laptop => laptop.id === id)).filter(Boolean);
  const limitReached = selectedIds.length >= 3;

  function toggleLaptop(id) {
    setSelectedIds(current => {
      if (current.includes(id)) return current.filter(selectedId => selectedId !== id);
      if (current.length >= 3) return current;
      return [...current, id];
    });
  }

  return (
    <main>
      <h1>Laptop comparison shortlist</h1>
      <p>Select up to three products. Selected: {selectedIds.length}/3</p>

      <section>
        {laptops.map(laptop => {
          const selected = selectedIds.includes(laptop.id);
          return (
            <LaptopCard
              key={laptop.id}
              laptop={laptop}
              selected={selected}
              disabled={!selected && limitReached}
              onToggle={toggleLaptop}
            />
          );
        })}
      </section>

      <h2>Comparison</h2>
      {selectedLaptops.length ? (
        <table>
          <thead><tr><th>Model</th><th>Price</th><th>RAM</th><th>Weight</th><th>Battery</th></tr></thead>
          <tbody>
            {selectedLaptops.map(laptop => (
              <tr key={laptop.id}>
                <th>{laptop.name}</th><td>{priceFormatter.format(laptop.price)}</td>
                <td>{laptop.ram} GB</td><td>{laptop.weight} kg</td><td>{laptop.battery} h</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p>Select at least one laptop to compare.</p>}
    </main>
  );
}

```
