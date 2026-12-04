const globalFlags = { analytics: true, betaEditor: false, exportLimit: 10 };
const account = {
  name: "Northwind",
  overrides: { betaEditor: true, exportLimit: 0 },
};

function resolveFlags(defaults, accountData) {
  const overrides = accountData?.overrides ?? {};
  return Object.fromEntries(
    Object.entries(defaults).map(([key, defaultValue]) => [
      key,
      // Nullish coalescing preserves meaningful false and zero overrides.
      overrides[key] ?? defaultValue,
    ]),
  );
}

function renderFlags(flags) {
  const list = document.querySelector("#features");
  list.replaceChildren();
  Object.entries(flags).forEach(([name, value]) => {
    const item = document.createElement("li");
    item.textContent = `${name}: ${String(value)}`;
    list.append(item);
  });
}

const resolvedFlags = resolveFlags(globalFlags, account);
renderFlags(resolvedFlags);

// Predict: overrides[key] || defaultValue would incorrectly replace false and 0.
console.log(resolvedFlags);
