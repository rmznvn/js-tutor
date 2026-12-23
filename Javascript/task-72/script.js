const now = Date.now();

const reservations = [
  { id: 1, equipment: "4K camera kit", customer: "Ava", expiresAt: new Date(now + 95_000) },
  { id: 2, equipment: "Podcast microphones", customer: "Noah", expiresAt: new Date(now + 3_670_000) },
  { id: 3, equipment: "Lighting set", customer: "Mia", expiresAt: new Date(now - 30_000) },
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const clock = document.querySelector("#clock");
const reservationList = document.querySelector("#reservations");

function getRemainingParts(expiresAt, currentTime = Date.now()) {
  const differenceMs = expiresAt.getTime() - currentTime;

  // Clamp elapsed reservations to zero so the UI never displays negative time.
  const safeMs = Math.max(0, differenceMs);
  const totalSeconds = Math.floor(safeMs / 1000);

  return {
    expired: differenceMs <= 0,
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function formatRemaining(parts) {
  if (parts.expired) return "Expired";

  // padStart keeps each time unit at two characters.
  return [parts.hours, parts.minutes, parts.seconds]
    .map(value => String(value).padStart(2, "0"))
    .join(":");
}

function renderReservations() {
  const currentTime = Date.now();
  clock.textContent = `Updated: ${dateFormatter.format(currentTime)}`;
  reservationList.replaceChildren();

  const states = reservations.map(reservation => {
    const remaining = getRemainingParts(reservation.expiresAt, currentTime);
    const item = document.createElement("li");

    item.textContent =
      `${reservation.equipment} — ${reservation.customer} — ` +
      `${formatRemaining(remaining)} (deadline: ${dateFormatter.format(reservation.expiresAt)})`;

    item.dataset.status = remaining.expired ? "expired" : "active";
    reservationList.append(item);
    return remaining;
  });

  // Stop the interval once every reservation has elapsed.
  return states.every(state => state.expired);
}

renderReservations();

const timerId = setInterval(() => {
  const allExpired = renderReservations();
  if (allExpired) clearInterval(timerId);
}, 1000);
