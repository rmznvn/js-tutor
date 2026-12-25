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
