# Linked route distance inputs

## Conditions

Confident junior · 25–35 min

**Topics:** Controlled inputs and derived state; supporting: conversion factors, rounding, numeric validation.

A route planner allows editing kilometres or miles. One mile equals 1.609344 kilometres. Round only the display of the opposite field to two decimal places.

**Done when:** Make both inputs editable. Preserve the active input string and derive the opposite field. Clearing either field clears both; zero is valid; negative or overflowing values have no conversion.

**Edge cases:** Zero produces 0.00; clearing must not display zero; changing the input unit must not round the original input on every render.

## How to reason — interviewer questions

Which field owns the current source value? Why store a string? What happens when the user types into the opposite field?

## Example first-person candidate answers

> I store the last edited unit and its raw string as one state value. An empty string represents a cleared input; Number alone would turn it into zero. I derive the opposite field and round only its display. When the user edits that field, its new string becomes the source.

## Walkthrough and manual checks

Model the source pair, convert according to the active unit, validate the input and calculated result, then wire both fields to the same setter. Avoid keeping two values in sync with effects. Check 10 km → 6.21 mi, edit miles to 2 → 3.22 km, then test clearing, zero and negative input.

**Alternative:** A single input plus a unit selector eliminates ambiguity about the editable source and simplifies state. Use it when the two-field interaction is not required.

## Full working code

### src/App.jsx

```jsx
import { useState } from "react";

const kmPerMile = 1.609344;

export default function App() {
  // Keep the user's raw input and its unit together; derive the other field.
  const [entry, setEntry] = useState({ raw: "", unit: "km" });
  const distance = Number(entry.raw);
  // Number("") is zero, so check for blank before accepting a number.
  const valid = entry.raw !== "" && Number.isFinite(distance) && distance >= 0;
  const converted = entry.unit === "km" ? distance / kmPerMile : distance * kmPerMile;
  const shown = valid && Number.isFinite(converted) ? converted.toFixed(2) : "";

  function renderInput(label, unit) {
    return (
      <label>
        {label}{" "}
        <input
          type="number" min="0" step="any"
          value={entry.unit === unit ? entry.raw : shown}
          // Editing the other field makes that field the new source.
          onChange={event => setEntry({ unit, raw: event.target.value })}
        />
      </label>
    );
  }

  return (
    <main>
      <h1>Route distance converter</h1>
      {renderInput("Kilometres", "km")}{" "}
      {renderInput("Miles", "mi")}
      {entry.raw !== "" && (!valid || shown === "") && (
        <p role="status">Enter a non-negative distance within range.</p>
      )}
    </main>
  );
}
```
