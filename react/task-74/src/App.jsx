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
