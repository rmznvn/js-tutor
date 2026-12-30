# Warehouse label entry with focus management

## Conditions

Strong junior+ → early middle · 35–45 min

**Topics:** New: useRef for DOM access (introduced today). Supporting: controlled forms, validation order, immutable updates, stable keys.

A warehouse operator repeatedly enters a SKU and bin. SKU must be 4–8 ASCII letters/digits after trimming and uppercasing; bin must be one letter, hyphen, two digits (e.g. A-01); each normalized SKU must be unique. On form submit, focus the first invalid field (or SKU for a duplicate). On success, append the label, clear fields and error, and focus SKU for the next entry.

**Edge cases:** Both fields invalid: focus SKU first; valid SKU but invalid bin: focus bin; case-insensitive duplicate SKU adds nothing and focuses SKU.

## New concept primer

useRef(initialValue) returns a stable object with a current property. A ref attached to an input using ref={inputRef} is set to the DOM node after commit; React resets it to null on unmount. For example, a button handler can call inputRef.current?.focus(). Updating current does not cause a render. Use state for values that the UI displays, refs for imperative actions such as focus. Here inputs remain mounted, so no effect is needed to focus after a submit event.

## How to reason — interviewer questions

Why keep SKU and bin in state rather than refs? When is current available? How do you choose which input to focus? Why normalize before duplicate checking?

## Example first-person candidate answers

> I need controlled state because the UI must reflect clearing and editing fields. I use refs only to access the committed input nodes for focus. I validate in field order and return after moving focus to the first field requiring correction. I normalize the SKU before checking duplicates so ab12 and AB12 are the same identity. After a successful immutable append I clear the draft and focus the SKU input, which is already mounted.

## Walkthrough, mistakes and manual checks

1. Store the two draft fields, label list, and submitted error. 2. Attach one ref to each input. 3. Normalize and validate on submit; the SKU regex accepts 4–8 uppercase letters or digits; the bin regex accepts one uppercase letter followed by a hyphen and two digits. 4. Check duplicate normalized SKU. 5. Append a new record, reset the form and focus SKU. Avoid using refs as visible state or accessing a node during render. Checks: invalid SKU, valid SKU with invalid bin, successful label AB12 / A-01, then duplicate ab12; verify focus with Tab or document.activeElement.

**Alternative:** Use the native constraint-validation API with required, pattern and reportValidity for format errors. Native validation can focus invalid inputs, but case-normalized uniqueness still needs custom logic and user-visible handling.

## Full working code

### src/App.jsx

```jsx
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
```
