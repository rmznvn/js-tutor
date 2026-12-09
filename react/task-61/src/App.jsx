import { useState } from "react";

const variants = [
  { id: "navy-s", color: "Navy", size: "S", price: 49, stock: 3 },
  { id: "navy-m", color: "Navy", size: "M", price: 49, stock: 0 },
  { id: "sand-s", color: "Sand", size: "S", price: 54, stock: 2 },
  { id: "sand-m", color: "Sand", size: "M", price: 54, stock: 4 },
];

const colors = [...new Set(variants.map((variant) => variant.color))];
const sizes = [...new Set(variants.map((variant) => variant.size))];
const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function OptionGroup({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option}>
          <input
            type="radio"
            name={label}
            value={option}
            checked={value === option}
            onChange={(event) => onChange(event.target.value)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}

export default function App() {
  // Store only the user's choices. The selected variant is derived below.
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [message, setMessage] = useState("");

  const selectedVariant =
    variants.find(
      (variant) => variant.color === color && variant.size === size,
    ) ?? null;

  const canAdd = selectedVariant !== null && selectedVariant.stock > 0;

  function addToCart() {
    if (!canAdd) return;
    setMessage(`Added ${selectedVariant.color}, size ${selectedVariant.size}.`);
  }

  function chooseColor(nextColor) {
    setColor(nextColor);
    setMessage("");
  }

  function chooseSize(nextSize) {
    setSize(nextSize);
    setMessage("");
  }

  return (
    <main>
      <h1>Everyday sweatshirt</h1>
      <OptionGroup label="Color" options={colors} value={color} onChange={chooseColor} />
      <OptionGroup label="Size" options={sizes} value={size} onChange={chooseSize} />

      {!color || !size ? (
        <p>Choose a color and size.</p>
      ) : selectedVariant?.stock > 0 ? (
        <p>
          {priceFormatter.format(selectedVariant.price)} · {selectedVariant.stock} in stock
        </p>
      ) : (
        <p>This combination is unavailable.</p>
      )}

      <button type="button" disabled={!canAdd} onClick={addToCart}>
        Add to cart
      </button>
      <p aria-live="polite">{message}</p>
    </main>
  );
}
