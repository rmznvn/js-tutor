# JavaScript Task 70 — High-Volume Campaign Counter

**Difficulty:** confident junior+  
**Main topic:** `BigInt` and `Intl.NumberFormat`  
**Supporting topics:** `Map`, numeric validation, `reduce`, DOM forms

## Conditions

### User scenario

A campaign dashboard must add impression counts that may exceed `Number.MAX_SAFE_INTEGER` and display exact totals with locale-aware separators.

### Completion criteria

- Store channel counters as `BigInt` values in a `Map`.
- Accept only whole-number strings greater than zero.
- Add the value without losing precision and render channel and overall totals with `Intl.NumberFormat`.

### Edge cases

- Zero, a negative number, decimal, or scientific notation
- A value larger than `Number.MAX_SAFE_INTEGER`
- A missing channel counter, handled with `?? 0n`

**Estimated time:** 35–50 minutes

## How to reason — interviewer questions

- Why would `Number` be unsafe for this counter?
- Why validate the string before calling `BigInt`?
- Can `BigInt` and `Number` be added directly?
- Why is a `Map` reasonable for channel counters?

## Example first-person candidate answers

- I use `BigInt` because campaign totals can exceed the largest safely represented integer in `Number`. BigInt preserves exact integer arithmetic.
- I validate first because `BigInt` throws for decimals and malformed strings. A regular expression also lets the UI enforce a deliberate format.
- I cannot mix BigInt and Number in arithmetic. The accumulator, fallback, and parsed amount therefore all use the `n` BigInt form.
- A Map represents dynamic channel-to-count pairs and provides clear iteration and lookup methods.

## Step-by-step breakdown

1. Model counters and display labels with Maps.
2. Validate the raw input string, then convert it to BigInt.
3. Use a BigInt accumulator to calculate the total.
4. Format BigInt values with `Intl.NumberFormat` and rerender after a valid submission.

### Common mistakes

- Converting the input to Number before BigInt and already losing precision.
- Mixing `0` with BigInt values instead of using `0n`.
- Assuming BigInt accepts decimal or exponent notation.

### Manual checks

- Add `9007199254740993` and verify the exact value remains visible.
- Try `0`, `-2`, `1.5`, and `1e6`; each must be rejected.
- Add valid values to different channels and verify the total.

### Alternative

Store validated decimal strings and use a decimal arithmetic library when fractional values are required. BigInt is the simpler native choice for integer-only counters.

## Full working code

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Campaign counter</title></head>
  <body>
    <h1>High-volume campaign counter</h1>
    <form id="counter-form">
      <label>Channel <select id="channel"><option value="search">Search</option><option value="social">Social</option><option value="email">Email</option></select></label>
      <label>New impressions <input id="amount" inputmode="numeric" placeholder="e.g. 9007199254740993" required /></label>
      <button>Add impressions</button>
    </form>
    <p id="error" role="alert"></p>
    <p id="total"></p>
    <ul id="channels"></ul>
    <script src="script.js"></script>
  </body>
</html>

```

### `script.js`

```js
const counters = new Map([
  ["search", 9_007_199_254_740_993n],
  ["social", 2_500_000n],
  ["email", 0n],
]);

const labels = new Map([
  ["search", "Search"],
  ["social", "Social"],
  ["email", "Email"],
]);

const integerFormatter = new Intl.NumberFormat("en-US");
const form = document.querySelector("#counter-form");
const channelSelect = document.querySelector("#channel");
const amountInput = document.querySelector("#amount");
const error = document.querySelector("#error");
const totalOutput = document.querySelector("#total");
const channelList = document.querySelector("#channels");

function parsePositiveBigInt(value) {
  const normalized = value.trim();

  // BigInt accepts integer strings, but the explicit pattern gives the UI
  // a predictable rule and rejects decimals, signs, and scientific notation.
  if (!/^\d+$/.test(normalized)) return null;

  const amount = BigInt(normalized);
  return amount > 0n ? amount : null;
}

function calculateTotal(source) {
  return [...source.values()].reduce((sum, count) => sum + count, 0n);
}

function renderCounters() {
  channelList.replaceChildren();

  for (const [channel, count] of counters) {
    const item = document.createElement("li");
    item.textContent = `${labels.get(channel)}: ${integerFormatter.format(count)}`;
    channelList.append(item);
  }

  totalOutput.textContent = `Total: ${integerFormatter.format(calculateTotal(counters))}`;
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const amount = parsePositiveBigInt(amountInput.value);
  if (amount === null) {
    error.textContent = "Enter a whole number greater than zero.";
    return;
  }

  const channel = channelSelect.value;
  const currentCount = counters.get(channel) ?? 0n;
  counters.set(channel, currentCount + amount);

  error.textContent = "";
  amountInput.value = "";
  amountInput.focus();
  renderCounters();
});

renderCounters();

```
