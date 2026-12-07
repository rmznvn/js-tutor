const documents = new Map([
  ["a", { id: "a", title: "Project brief" }],
  ["b", { id: "b", title: "Budget" }],
  ["c", { id: "c", title: "Timeline" }],
  ["d", { id: "d", title: "Final report" }],
]);

function createRecentCache(limit = 3) {
  if (!Number.isInteger(limit) || limit < 1) throw new Error("Limit must be positive.");
  // The closure retains only entries still present in this private Map.
  const recent = new Map();

  return {
    visit(document) {
      // Delete then set moves an existing entry to the newest position.
      recent.delete(document.id);
      recent.set(document.id, { ...document });

      if (recent.size > limit) {
        const oldestId = recent.keys().next().value;
        recent.delete(oldestId);
      }
    },
    getItems() {
      // Newest-first result and fresh objects protect private values.
      return [...recent.values()].toReversed().map((item) => ({ ...item }));
    },
    clear() {
      recent.clear();
    },
  };
}

const cache = createRecentCache(3);
const list = document.querySelector("#recent");

function render() {
  list.replaceChildren();
  cache.getItems().forEach((doc) => {
    const item = document.createElement("li");
    item.textContent = doc.title;
    list.append(item);
  });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const document = documents.get(button.dataset.id);
  if (document) cache.visit(document);
  render();
});

// Removing an entry removes the cache's retained reference. It may then become
// garbage-collectable if no other reachable references exist; collection timing is unspecified.
