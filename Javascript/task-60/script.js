const listings = [
  { id: 1, title: "Oak desk", price: 180, description: "Solid wood desk in good condition" },
  { id: 2, title: "", price: 45, description: "Small side table" },
  { id: 3, title: "Concert ticket", price: 0, description: "Free replica ticket" },
  { id: 4, title: "Vintage lamp", price: 75, description: "A".repeat(130) },
];

const listingSelect = document.querySelector("#listing");
const checkButton = document.querySelector("#check");
const result = document.querySelector("#result");

// Each rule has the same contract: return an error message or null.
// This makes rules interchangeable callback functions.
const hasTitle = (listing) =>
  listing.title.trim() ? null : "Add a title.";

const hasValidPrice = (listing) =>
  Number.isFinite(listing.price) && listing.price > 0
    ? null
    : "Price must be a positive number.";

const descriptionFits = (listing) =>
  listing.description.trim().length <= 120
    ? null
    : "Description must contain at most 120 characters.";

function excludesWords(...blockedWords) {
  // The returned rule closes over blockedWords, so that configuration remains
  // available after excludesWords has finished executing.
  return function checkBlockedWords(listing) {
    const text = `${listing.title} ${listing.description}`.toLowerCase();
    const foundWord = blockedWords.find((word) => text.includes(word.toLowerCase()));
    return foundWord ? `Remove the blocked word: ${foundWord}.` : null;
  };
}

function createRuleEngine(...rules) {
  // The engine closes over an independent rules array. filter removes null
  // results and returns only user-facing validation messages.
  return function validate(listing) {
    return rules.map((rule) => rule(listing)).filter(Boolean);
  };
}

const validateListing = createRuleEngine(
  hasTitle,
  hasValidPrice,
  descriptionFits,
  excludesWords("replica", "counterfeit"),
);

function renderOptions() {
  listings.forEach((listing) => {
    const option = document.createElement("option");
    option.value = String(listing.id);
    option.textContent = listing.title || `Untitled listing #${listing.id}`;
    listingSelect.append(option);
  });
}

function checkSelectedListing() {
  const selectedId = Number(listingSelect.value);
  const listing = listings.find((item) => item.id === selectedId);

  // Guard against an invalid select value instead of calling the engine with undefined.
  if (!listing) {
    result.textContent = "Listing not found.";
    result.className = "rejected";
    return;
  }

  const errors = validateListing(listing);
  result.replaceChildren();
  result.className = errors.length === 0 ? "approved" : "rejected";

  if (errors.length === 0) {
    result.textContent = "Approved for publication.";
    return;
  }

  const list = document.createElement("ul");
  errors.forEach((error) => {
    const item = document.createElement("li");
    item.textContent = error;
    list.append(item);
  });
  result.append(list);
}

renderOptions();
checkButton.addEventListener("click", checkSelectedListing);
checkSelectedListing();
