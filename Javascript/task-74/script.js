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
