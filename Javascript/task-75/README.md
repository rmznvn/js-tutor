# Pickup locker lookup

## Conditions

Junior+ · 35–45 min

**Topics:** Closures and promise result ordering; supporting: async/await, try/catch, DOM submit events.

A parcel pickup form looks up a locker by district. The mock returns North Library after 1.4 seconds, South Market after 150 ms, and an error for other names after 150 ms.

**Done when:** Trim and lowercase input. Show searching, a locker, or an actionable message. Only the most recent submission may update the result, regardless of completion order.

**Edge cases:** Slow North followed by South must keep South; a newer unknown district must keep its error; a blank submission must invalidate pending work.

## How to reason — interviewer questions

What happens to the call stack at await? Which variable is shared between calls, and which belongs to one call? Predict the final result after quickly submitting North then South.

## Example first-person candidate answers

> I return a function that closes over one counter. Each call saves its own ID before awaiting, and the async function yields while the promise is pending. When an older call resumes, I compare its ID before writing, including inside catch. North resolves last, but South stays visible because only South owns the latest ID.

## Walkthrough and manual checks

Build the mock, create one controller, increment before validation, then guard both success and failure. Avoid creating a new controller inside each submit or guarding success only. Check North→South, North→West, West→North (old failure), and North→blank in quick succession.

**Alternative:** AbortController can also stop work when the underlying API supports cancellation. A counter works for any promise, but obsolete work still runs.

## Full working code

### index.html

```html
<!doctype html>
<html lang="en">
<meta charset="UTF-8">
<title>Pickup locker lookup</title>
<h1>Pickup locker lookup</h1>
<p>Try North, South, or West.</p>
<form id="lookup">
  <label>District <input id="district"></label>
  <button>Find locker</button>
</form>
<p id="status" role="status"></p>
<script src="script.js"></script>
</html>
```

### script.js

```js
// Fixed delays make the race reproducible without a server.
function lookupLocker(district) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (district === "north") resolve("North Library");
      else if (district === "south") resolve("South Market");
      else reject(new Error("No locker in this district."));
    }, district === "north" ? 1400 : 150);
  });
}

function createLookupController(lookup, show) {
  // All calls to the returned function share this private counter.
  let latest = 0;
  return async function search(rawDistrict) {
    // Capture this call's ID before awaiting. Even blank input cancels the last result.
    const requestId = ++latest;
    const district = rawDistrict.trim().toLowerCase();
    if (!district) {
      show("Enter a district.");
      return;
    }

    show("Searching…");
    try {
      const locker = await lookup(district);
      // A newer submission owns the status, even if it already finished.
      if (requestId === latest) show(locker);
    } catch (error) {
      // An old failure must also stay invisible.
      if (requestId === latest) show(error.message);
    }
  };
}

const form = document.querySelector("#lookup");
const district = document.querySelector("#district");
const output = document.querySelector("#status");
const search = createLookupController(lookupLocker, message => {
  // textContent shows status as plain text; role=status announces changes.
  output.textContent = message;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  search(district.value);
});
```
