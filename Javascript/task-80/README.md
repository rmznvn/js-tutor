# Modular bike-share ride quote

**Strong Junior+ · 30–40 min**

**Topics:** Main: ES modules (new), pure functions. Supporting: integer cents, Math.ceil/min/max, Number.isInteger, Intl.NumberFormat.

A bike-share interface must quote rides of 0–1440 whole minutes. Zero costs nothing; positive rides cost $1.50 unlock, first ten minutes included, then $0.75 per started five-minute block, capped at $12. Split reusable quoteRide(minutes) and formatPrice(cents) from the caller into pricing.mjs and script.mjs. Invalid duration throws RangeError. Display 0, 10, 11, 15, 16, 1440 minutes: $0.00, $1.50, $2.25, $2.25, $3.00, $12.00.

**Edge cases:** 0 vs 1 minute; 10 vs 11 and 15 vs 16 minutes; reject -1, 1.5, NaN and string '10'.

**Completion:** All requirements and edge cases pass.

## New concept

An ES module has its own scope; export makes a declaration available to import explicitly. Example: in math.mjs write `export function double(n) { return n * 2; }`; in app.mjs write `import { double } from './math.mjs';`. Node recognizes .mjs as an ES module; run `node app.mjs`. In browsers use a script with type=module served by HTTP. Imports use relative paths and exported names. Modules are introduced today, not assumed mastered.

## How to reason — interviewer questions

Which rules belong in the calculator and which are presentation? Why integer cents? Why ceil rather than round? What happens at zero and the cap? Why use a named export?

## Sample candidate answer

I would keep pricing pure and return integer cents, because currency formatting is a separate concern. I would export the calculation and formatting separately so multiple callers can reuse the same rules without copying them. I would reject invalid durations before calculation, special-case zero, count only the minutes after ten and round started blocks upward. I would verify 10/11 and 15/16 because those are tariff boundaries, and use 1440 to test the cap.

## Walkthrough, mistakes and manual checks

Validate numeric whole-minute input. Handle zero. Compute billable minutes beyond ten and round with ceil. Add unlock fee and cap integer cents. Format only in the caller. Common errors: applying unlock fee to zero, using round, treating numeric strings as numbers without an explicit conversion. Manual checks: 0→0 cents, 11→225, 15→225, 16→300, 1440→1200, invalid throws.

**Alternative:** Keep both functions in a single script if there is only one short caller. This is simpler to run, but imports make reuse and independent testing easier as interfaces grow.

Run `node script.mjs` in this folder.

## Complete solution

### pricing.mjs

```js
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
```

### script.mjs

```js
// Named imports refer to the exports of the neighboring module.
import { quoteRide, formatPrice } from "./pricing.mjs";

// Call the same reusable calculation with several input values.
for (const minutes of [0, 10, 11, 15, 16, 1440]) {
  console.log(`${minutes} min: ${formatPrice(quoteRide(minutes))}`);
}
```
