# JavaScript Task 73 — Shipment Status Preview

**Difficulty:** confident junior+  
**Main topic:** object references, mutation, reassignment, and deep copies  
**Supporting topics:** function arguments, spread, `structuredClone`, DOM events

## Conditions

### User scenario

A shipping dashboard must preview a status change without modifying committed shipment data, then apply the same change only when the operator confirms it.

### Completion criteria

- Create a deep copy for Preview so nested history remains unchanged.
- Apply changes to the committed object only from the Apply action.
- Demonstrate that property mutation escapes a function but local parameter reassignment does not.
- Provide a reset that creates a fresh deep copy.

### Edge cases

- Nested history must not be shared by Preview and committed data
- Repeated Apply operations append separate history entries
- The compatibility fallback only supports this exercise’s plain JSON-compatible data

**Estimated time:** 45–60 minutes

## How to reason — interviewer questions

- Does JavaScript pass objects by reference?
- Why is object spread insufficient for this preview?
- What is the difference between mutating a parameter and reassigning it?
- What limitations does the JSON cloning fallback have?

## Example first-person candidate answers

- JavaScript passes every argument by value. For an object, the passed value is a reference to the same object, so property mutation is visible to the caller.
- Spread copies only the outer object; the nested history array would still be shared. I need a deep copy before preview mutation.
- Mutation follows the copied reference to the shared object. Reassignment only replaces the function’s local parameter value.
- JSON cloning loses values such as Date, Map, undefined, and functions. It is acceptable only because this object contains JSON-compatible data.

## Step-by-step breakdown

1. Keep an untouched initial object and create committed state from a deep copy.
2. Write one mutating domain function used by both Preview and Apply.
3. Preview by calling it with a deep clone.
4. Apply by calling it with the committed object.
5. Use a console checkpoint to compare mutation and reassignment.

### Common mistakes

- Using `{...shipment}` and sharing the nested history array.
- Saying JavaScript passes an object itself by reference.
- Resetting to the original object and then mutating the original.

### Manual checks

- Preview a change and verify committed history is unchanged.
- Apply twice and verify two history entries are added.
- Reset and confirm the original status and history return.

### Alternative

Make the domain function pure and return a fully immutable shipment object. That is usually easier to reason about; the mutating version is intentional here to practise reference behavior.

## Full working code

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Shipment preview</title></head>
  <body>
    <h1>Shipment status preview</h1>
    <label>Next status
      <select id="status"><option>Packed</option><option>Dispatched</option><option>Delivered</option></select>
    </label>
    <button id="preview">Preview change</button>
    <button id="apply">Apply change</button>
    <button id="reset">Reset</button>
    <h2>Committed shipment</h2><pre id="committed"></pre>
    <h2>Preview</h2><pre id="preview-output">No preview yet.</pre>
    <script src="script.js"></script>
  </body>
</html>

```

### `script.js`

```js
const originalShipment = {
  id: "SH-2048",
  status: "Created",
  recipient: {
    name: "Jordan Lee",
    address: { city: "Leeds", postcode: "LS1 4DY" },
  },
  history: [{ status: "Created", at: "2026-12-23T08:00:00Z" }],
};

function cloneShipment(shipment) {
  // structuredClone handles nested arrays and objects.
  // The JSON fallback is acceptable here because this plain data contains no Date, Map, or functions.
  return typeof structuredClone === "function"
    ? structuredClone(shipment)
    : JSON.parse(JSON.stringify(shipment));
}

let committedShipment = cloneShipment(originalShipment);

const statusSelect = document.querySelector("#status");
const previewButton = document.querySelector("#preview");
const applyButton = document.querySelector("#apply");
const resetButton = document.querySelector("#reset");
const committedOutput = document.querySelector("#committed");
const previewOutput = document.querySelector("#preview-output");

function updateShipment(shipment, nextStatus) {
  // The argument receives a value that references the same object.
  // Changing its properties therefore mutates the caller's object.
  shipment.status = nextStatus;
  shipment.history.push({
    status: nextStatus,
    at: new Date().toISOString(),
  });

  return shipment;
}

function reassignOnlyLocally(shipment) {
  // Reassignment changes only this local parameter.
  // It does not point committedShipment at the new object.
  shipment = { ...shipment, status: "Local reassignment" };
  return shipment;
}

function renderCommitted() {
  committedOutput.textContent = JSON.stringify(committedShipment, null, 2);
}

previewButton.addEventListener("click", () => {
  // Mutate a deep clone so nested history changes cannot leak into committed data.
  const previewShipment = cloneShipment(committedShipment);
  updateShipment(previewShipment, statusSelect.value);
  previewOutput.textContent = JSON.stringify(previewShipment, null, 2);
  renderCommitted();
});

applyButton.addEventListener("click", () => {
  updateShipment(committedShipment, statusSelect.value);
  previewOutput.textContent = "Change applied.";
  renderCommitted();
});

resetButton.addEventListener("click", () => {
  committedShipment = cloneShipment(originalShipment);
  previewOutput.textContent = "No preview yet.";
  renderCommitted();
});

// Output-prediction checkpoint:
const localResult = reassignOnlyLocally(committedShipment);
console.log(localResult.status); // "Local reassignment"
console.log(committedShipment.status); // still "Created"

renderCommitted();

```
