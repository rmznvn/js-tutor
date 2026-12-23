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
