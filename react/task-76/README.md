# Shared-stock ceramics cart

## Conditions

Junior+ → early middle · 35–45 min

**Topics:** Functional updates across related quantities; supporting: derived state, immutable objects, callbacks and list rendering.

A ceramics workshop has five blank tiles. A single tile consumes one; a kit consumes three. Both products draw from the same pool.

**Done when:** Show both product counts and remaining tiles. Disable Add when a product cannot fit and Remove when its count is zero. Enforce those rules in the functional update as well.

**Edge cases:** One kit leaves two singles available; a full cart cannot accept any adds; removing a kit releases three tiles and must re-enable eligible adds.

## How to reason — interviewer questions

Why store only product quantities? Why guard inside the setter as well as disabling buttons? Which quantities are affected when a kit is removed?

## Example first-person candidate answers

> I store only item counts because remaining stock is derived from counts times tiles per unit. I check the rules inside the functional setter against its latest state, so queued updates cannot oversell. Removing a kit changes only its count and the derived remainder increases by three.

## Walkthrough and manual checks

Calculate usage with reduce. For each click calculate the proposed quantity and shared usage, reject invalid updates, and copy the counts object on success. Avoid separate stock per product or subtracting one tile for every item. Check kit→two singles→remove kit; try a second kit while only two tiles remain.

**Alternative:** An array of line items works better for an editable catalog, with map or filter for updates. A keyed object keeps this fixed two-product cart compact.

## Full working code

### src/App.jsx

```jsx
import { useState } from "react";

const stock = 5;
const products = [
  { id: "single", label: "Single tile", tiles: 1 },
  { id: "kit", label: "Workshop kit", tiles: 3 },
];

function usedTiles(counts) {
  // Different products consume the same stock at different rates.
  return products.reduce((sum, item) => sum + counts[item.id] * item.tiles, 0);
}

export default function App() {
  // Counts are the source of truth; remaining stock is derived each render.
  const [counts, setCounts] = useState({ single: 0, kit: 0 });
  const remaining = stock - usedTiles(counts);

  function change(item, delta) {
    setCounts(current => {
      const quantity = current[item.id] + delta;
      // Use the latest state for both guards, including queued updates.
      if (quantity < 0 || usedTiles(current) + delta * item.tiles > stock) {
        return current;
      }
      return { ...current, [item.id]: quantity };
    });
  }

  return (
    <main>
      <h1>Ceramics workshop cart</h1>
      <p role="status">{remaining} tiles available</p>
      <ul>
        {products.map(item => (
          <li key={item.id}>
            {item.label} ({item.tiles} tiles per unit): {counts[item.id]}{" "}
            {/* Both controls reflect the same rules as the state update. */}
            <button disabled={counts[item.id] === 0} onClick={() => change(item, -1)}>
              Remove {item.label}
            </button>{" "}
            <button disabled={remaining < item.tiles} onClick={() => change(item, 1)}>
              Add {item.label}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
```
