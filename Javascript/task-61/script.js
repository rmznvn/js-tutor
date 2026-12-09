const shipments = [
  {
    id: "PKG-104",
    events: [
      { status: "Created", successful: true },
      { status: "Collected", successful: true },
      { status: "Sorting scan failed", successful: false },
      { status: "Sorted", successful: true },
      { status: "Out for delivery", successful: true },
    ],
  },
  {
    id: "PKG-205",
    events: [
      { status: "Created", successful: true },
      { status: "Address check failed", successful: false },
    ],
  },
  { id: "PKG-EMPTY", events: [] },
];

const shipmentSelect = document.querySelector("#shipment");
const summary = document.querySelector("#summary");
const timeline = document.querySelector("#timeline");

function analyzeShipment(events) {
  // at(-1) reads the last element without mutating the array.
  const latestEvent = events.at(-1) ?? null;

  // findLast searches from right to left and returns the newest matching object.
  const latestSuccessful = events.findLast((event) => event.successful) ?? null;

  // findLastIndex returns the position of the newest failure, or -1 when absent.
  const latestFailureIndex = events.findLastIndex((event) => !event.successful);

  return {
    latestEvent,
    latestSuccessful,
    latestFailureIndex,
    needsAttention: latestEvent !== null && !latestEvent.successful,
  };
}

function renderShipment() {
  const shipment = shipments.find((item) => item.id === shipmentSelect.value);
  const events = shipment?.events ?? [];
  const analysis = analyzeShipment(events);

  timeline.replaceChildren();
  events.forEach((event) => {
    const item = document.createElement("li");
    item.textContent = event.status;
    item.dataset.error = String(!event.successful);
    timeline.append(item);
  });

  if (!analysis.latestEvent) {
    summary.textContent = "No tracking events yet.";
    return;
  }

  const failureText =
    analysis.latestFailureIndex === -1
      ? "No failures recorded."
      : `Latest failure is event ${analysis.latestFailureIndex + 1}.`;

  summary.innerHTML = `
    <p>Current event: <strong>${analysis.latestEvent.status}</strong></p>
    <p>Latest successful event: <strong>${analysis.latestSuccessful?.status ?? "None"}</strong></p>
    <p>${failureText}</p>
    <p>${analysis.needsAttention ? "Manual attention required." : "Shipment can continue."}</p>
  `;
}

shipments.forEach((shipment) => {
  const option = document.createElement("option");
  option.value = shipment.id;
  option.textContent = shipment.id;
  shipmentSelect.append(option);
});

shipmentSelect.addEventListener("change", renderShipment);
renderShipment();
