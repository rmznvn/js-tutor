import { useRef, useState } from "react";

export default function App() {
  const [sku, setSku] = useState("");
  const [bin, setBin] = useState("");
  const [labels, setLabels] = useState([]);
  const [error, setError] = useState("");

  // Refs point to real input elements after commit; they do not store UI data.
  const skuRef = useRef(null);
  const binRef = useRef(null);

  function submit(event) {
    event.preventDefault();
    const code = sku.trim().toUpperCase();
    const location = bin.trim().toUpperCase();

    // Validate in field order and focus the first field requiring correction.
    if (!/^[A-Z0-9]{4,8}$/.test(code)) {
      setError("SKU must contain 4–8 letters or digits.");
      skuRef.current?.focus();
      return;
    }
    if (!/^[A-Z]-\d{2}$/.test(location)) {
      setError("Bin must look like A-01.");
      binRef.current?.focus();
      return;
    }
    if (labels.some(label => label.sku === code)) {
      setError("This SKU already has a label.");
      skuRef.current?.focus();
      return;
    }

    // One SKU identifies one label; append a fresh record without mutation.
    setLabels(current => [...current, { sku: code, bin: location }]);
    setSku("");
    setBin("");
    setError("");
    // Return focus to the first input for the next scan.
    skuRef.current?.focus();
  }

  return (
    <main>
      <h1>Warehouse label entry</h1>
      <form onSubmit={submit} noValidate>
        <label>SKU <input ref={skuRef} value={sku} onChange={event => setSku(event.target.value)} /></label>
        <label>Bin <input ref={binRef} value={bin} onChange={event => setBin(event.target.value)} /></label>
        <button>Add label</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <p>Labels: {labels.length}</p>
      <ul>{labels.map(label => <li key={label.sku}>{label.sku} — {label.bin}</li>)}</ul>
    </main>
  );
}
