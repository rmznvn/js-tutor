// Export the pure calculation so the UI and other modules can reuse it.
export function quoteRide(minutes) {
  // Reject invalid input before doing arithmetic. The UI converts strings first.
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 1440) {
    throw new RangeError("Minutes must be an integer from 0 to 1440");
  }

  // A ride that never started has no unlock fee.
  if (minutes === 0) return 0;

  // Only time above ten minutes is billable; round partial blocks up.
  const paidBlocks = Math.ceil(Math.max(0, minutes - 10) / 5);

  // Calculate in integer cents and apply the maximum daily charge.
  return Math.min(1200, 150 + paidBlocks * 75);
}

// Keep display formatting separate from business rules.
export function formatPrice(cents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
  }).format(cents / 100);
}
