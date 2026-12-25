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
