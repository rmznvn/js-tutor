import { useState } from "react";

const ingredients = [
  { id: 1, name: "Flour", amount: 240, unit: "g" },
  { id: 2, name: "Milk", amount: 300, unit: "ml" },
  { id: 3, name: "Eggs", amount: 2, unit: "piece" },
];
const baseServings = 4;

function formatAmount(value) {
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 }).format(value);
}

export default function App() {
  const [servings, setServings] = useState(4);
  const multiplier = servings / baseServings;

  // Scaled ingredients are derived from the selected serving count.
  const scaledIngredients = ingredients.map((ingredient) => ({
    ...ingredient,
    scaledAmount: ingredient.amount * multiplier,
  }));

  function changeServings(rawValue) {
    const value = Number(rawValue);
    // Keep the supported range explicit and reject decimals.
    if (Number.isInteger(value) && value >= 1 && value <= 20) setServings(value);
  }

  return (
    <main>
      <h1>Pancake recipe</h1>
      <label>
        Servings
        <input type="number" min="1" max="20" step="1" value={servings}
          onChange={(event) => changeServings(event.target.value)} />
      </label>

      <ul>
        {scaledIngredients.map((ingredient) => (
          <li key={ingredient.id}>
            {ingredient.name}: {formatAmount(ingredient.scaledAmount)}{" "}
            {ingredient.unit}
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setServings(4)}>Reset to 4</button>
    </main>
  );
}
