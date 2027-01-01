// Named imports refer to the exports of the neighboring module.
import { quoteRide, formatPrice } from "./pricing.mjs";

// Call the same reusable calculation with several input values.
for (const minutes of [0, 10, 11, 15, 16, 1440]) {
  console.log(`${minutes} min: ${formatPrice(quoteRide(minutes))}`);
}
