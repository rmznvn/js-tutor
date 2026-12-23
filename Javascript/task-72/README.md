# JavaScript Task 72 — Equipment Reservation Deadlines

**Difficulty:** confident junior+  
**Main topic:** dates, date arithmetic, and `setInterval`  
**Supporting topics:** `Intl.DateTimeFormat`, remainder, `every`, DOM rendering

## Conditions

### User scenario

An equipment-rental desk needs a live list showing each reservation deadline and the remaining hours, minutes, and seconds.

### Completion criteria

- Calculate remaining time from timestamps rather than decrementing a stored counter.
- Clamp elapsed reservations to zero and label them Expired.
- Format deadlines with `Intl.DateTimeFormat`.
- Stop the interval after every reservation has expired.

### Edge cases

- A reservation already expired before the first render
- Exactly zero milliseconds remaining
- An hour boundary where minutes and seconds must use the remainder operator

**Estimated time:** 40–55 minutes

## How to reason — interviewer questions

- Why recalculate from `Date.now()` on every tick?
- Why use `Math.max(0, difference)`?
- How do quotient and remainder produce hours, minutes, and seconds?
- When should the interval be cleared?

## Example first-person candidate answers

- I derive the remaining time from the real deadline on every tick, so delayed timer callbacks do not accumulate drift.
- Clamping prevents the interface from displaying negative countdown units after expiration.
- I divide total seconds for hours, then use remainder to remove complete hours and minutes before calculating smaller units.
- I clear the interval when every reservation is expired because no future visible value can change.

## Step-by-step breakdown

1. Store deadlines as Date objects.
2. Subtract the current timestamp from each deadline.
3. Clamp, convert to seconds, and split into time units.
4. Render the formatted deadline and countdown.
5. Use `every` to decide when the timer has no more work.

### Common mistakes

- Decrementing a variable once per callback and allowing timer drift.
- Forgetting that Date subtraction is measured in milliseconds.
- Leaving the interval active forever.

### Manual checks

- Confirm the already elapsed reservation says Expired immediately.
- Watch a countdown pass through a minute boundary.
- Temporarily shorten every deadline and confirm the interval stops after expiration.

### Alternative

Schedule one `setTimeout` per reservation for its expiration and render only when needed. That reduces repeated work but does not provide a visible second-by-second countdown.

## Full working code

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Reservation deadlines</title></head>
  <body>
    <h1>Equipment reservation deadlines</h1>
    <p id="clock"></p>
    <ul id="reservations"></ul>
    <script src="script.js"></script>
  </body>
</html>

```

### `script.js`

```js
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

```
