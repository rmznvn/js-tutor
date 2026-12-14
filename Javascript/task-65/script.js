const trips = [
  {
    id: "SAFE",
    legs: [
      { from: "Berlin", to: "Paris", departAt: "2026-12-20T08:00:00Z", arriveAt: "2026-12-20T09:45:00Z" },
      { from: "Paris", to: "Madrid", departAt: "2026-12-20T11:00:00Z", arriveAt: "2026-12-20T13:05:00Z" },
    ],
  },
  {
    id: "TIGHT",
    legs: [
      { from: "Oslo", to: "Amsterdam", departAt: "2026-12-22T06:00:00Z", arriveAt: "2026-12-22T08:00:00Z" },
      { from: "Amsterdam", to: "Lisbon", departAt: "2026-12-22T08:25:00Z", arriveAt: "2026-12-22T11:10:00Z" },
    ],
  },
  { id: "EMPTY", legs: [] },
];

const MIN_CONNECTION_MINUTES = 45;

function sortLegsWithoutMutation(legs) {
  const compareByDeparture = (first, second) =>
    new Date(first.departAt) - new Date(second.departAt);

  // toSorted is non-mutating. The spread-and-sort fallback supports older targets.
  return typeof legs.toSorted === "function"
    ? legs.toSorted(compareByDeparture)
    : [...legs].sort(compareByDeparture);
}

function analyzeTrip(legs, minimumConnectionMinutes = 45) {
  if (legs.length === 0) {
    return { valid: false, reason: "No travel legs.", connections: [], totalMinutes: 0 };
  }

  const sortedLegs = sortLegsWithoutMutation(legs);
  const allDatesValid = sortedLegs.every((leg) => {
    const departure = new Date(leg.departAt);
    const arrival = new Date(leg.arriveAt);
    return !Number.isNaN(departure.getTime()) && !Number.isNaN(arrival.getTime());
  });

  if (!allDatesValid) {
    return { valid: false, reason: "At least one date is invalid.", connections: [], totalMinutes: 0 };
  }

  const hasReversedLeg = sortedLegs.some(
    (leg) => new Date(leg.arriveAt) <= new Date(leg.departAt),
  );

  if (hasReversedLeg) {
    return { valid: false, reason: "A leg arrives before it departs.", connections: [], totalMinutes: 0 };
  }

  const connections = sortedLegs.slice(0, -1).map((leg, index) => {
    const nextLeg = sortedLegs[index + 1];
    const gapMinutes =
      (new Date(nextLeg.departAt) - new Date(leg.arriveAt)) / 60_000;

    return {
      airport: leg.to,
      minutes: gapMinutes,
      isSafe: gapMinutes >= minimumConnectionMinutes,
    };
  });

  const firstDeparture = new Date(sortedLegs[0].departAt);
  const finalArrival = new Date(sortedLegs.at(-1).arriveAt);
  const totalMinutes = (finalArrival - firstDeparture) / 60_000;

  return {
    valid: true,
    reason: "",
    connections,
    totalMinutes,
    hasUnsafeConnection: connections.some((connection) => !connection.isSafe),
  };
}

function formatDuration(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

const resultRoot = document.querySelector("#result");

trips.forEach((trip) => {
  const analysis = analyzeTrip(trip.legs, MIN_CONNECTION_MINUTES);
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  heading.textContent = `Trip ${trip.id}`;
  section.append(heading);

  if (!analysis.valid) {
    const message = document.createElement("p");
    message.textContent = analysis.reason;
    message.className = "warning";
    section.append(message);
  } else {
    const duration = document.createElement("p");
    duration.textContent = `Total journey: ${formatDuration(analysis.totalMinutes)}`;
    section.append(duration);

    const list = document.createElement("ul");
    analysis.connections.forEach((connection) => {
      const item = document.createElement("li");
      item.textContent = `${connection.airport}: ${connection.minutes} minutes — ${connection.isSafe ? "safe" : "too short"}`;
      if (!connection.isSafe) item.className = "warning";
      list.append(item);
    });
    section.append(list);
  }

  resultRoot.append(section);
});
