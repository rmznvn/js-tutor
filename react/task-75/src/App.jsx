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
