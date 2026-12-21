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
