# Transit fare resolver

## Conditions

Confident junior · 20–30 min

**Topics:** Nullish coalescing; supporting: optional chaining, scope/TDZ, integer cents, Intl.NumberFormat.

A transit kiosk quotes a fare from a known route and an optional rider pass. Default: 250 cents; Blue: 300; Green: no override. A rider pass can set a fare to zero.

**Done when:** Reject unknown routes even with a pass. For known routes, use pass → route → system default. Print results in dollars from a Node script.

**Edge cases:** A zero-cent pass wins; a missing rider still receives a route fare; an unknown route returns null.

## How to reason — interviewer questions

Which values count as missing? Should a pass make an unknown route valid? Predict what happens if the first quote runs before the rules declaration.

## Example first-person candidate answers

> I use ?? because zero means a free trip and must survive. I check the route first so the pass cannot override an invalid route. Calling quoteFare before the const rules initializer throws a ReferenceError when its default parameter reads rules: the function declaration is available, but rules is still in the temporal dead zone.

## Walkthrough and manual checks

Validate route membership, walk the fallback chain, then convert cents only for presentation. Avoid || for the fare and avoid interpreting null as zero. Check Blue with a free pass ($0.00), Blue without a pass ($3.00), Green without a rider ($2.50), and an unknown route with a pass (null).

**Alternative:** An explicit loop over the candidate fares makes per-source diagnostics easy, but adds control flow for a short fixed sequence.

## Full working code

### script.js

```js
"use strict";

const rules = {
  defaults: { fareCents: 250 },
  routes: { blue: { fareCents: 300 }, green: {} },
};
const currency = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD",
});

function quoteFare(routeId, rider, config = rules) {
  // Unknown routes are invalid even if a rider has a personal fare.
  const route = config.routes[routeId];
  if (!Object.hasOwn(config.routes, routeId)) return null;

  // Choose the first present value. A zero-cent pass is a real fare.
  return rider?.pass?.fareCents ?? route.fareCents ?? config.defaults.fareCents;
}

// Keep integer cents for the rule; convert to dollars only for display.
for (const [route, rider] of [
  ["blue", { pass: { fareCents: 0 } }],
  ["blue", {}],
  ["green", null],
  ["missing", null],
]) {
  const cents = quoteFare(route, rider);
  console.log(route, cents === null ? "Unknown route" : currency.format(cents / 100));
}
```
