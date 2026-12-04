import { useState } from "react";

const sizes = { small: 8, medium: 10, large: 12 };
const extras = [
  { id: "avocado", label: "Avocado", price: 2 },
  { id: "tofu", label: "Tofu", price: 3 },
  { id: "sauce", label: "Extra sauce", price: 1 },
];

export default function App() {
  const [size, setSize] = useState("medium");
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [quantity, setQuantity] = useState(1);

  function toggleExtra(extraId) {
    setSelectedExtras((current) =>
      current.includes(extraId)
        ? current.filter((id) => id !== extraId)
        : [...current, extraId],
    );
  }

  const extrasPrice = extras
    .filter((extra) => selectedExtras.includes(extra.id))
    .reduce((sum, extra) => sum + extra.price, 0);
  const unitPrice = sizes[size] + extrasPrice;
  const total = unitPrice * quantity;

  return (
    <main>
      <h1>Build your lunch bowl</h1>
      <label>
        Size
        <select value={size} onChange={(event) => setSize(event.target.value)}>
          {Object.entries(sizes).map(([name, price]) => (
            <option key={name} value={name}>{name} — €{price}</option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend>Extras</legend>
        {extras.map((extra) => (
          <label key={extra.id}>
            <input type="checkbox" checked={selectedExtras.includes(extra.id)}
              onChange={() => toggleExtra(extra.id)} />
            {extra.label} (+€{extra.price})
          </label>
        ))}
      </fieldset>

      <label>
        Quantity
        <input type="number" min="1" max="10" value={quantity}
          onChange={(event) => {
            const value = Number(event.target.value);
            if (Number.isInteger(value) && value >= 1 && value <= 10) setQuantity(value);
          }} />
      </label>
      <p>€{unitPrice} each × {quantity}</p>
      <p><strong>Total: €{total}</strong></p>
    </main>
  );
}
