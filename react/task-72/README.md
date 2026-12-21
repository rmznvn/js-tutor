# React Task 72 — Museum Collection Explorer

**Difficulty:** junior+ → early middle  
**Main topic:** combined search, filtering, pagination, and favorites  
**Supporting topics:** derived state, functional updates, stable keys, accessible toggle buttons

## Conditions

### User scenario

A museum explorer lets visitors search exhibits, filter by category, move through pages, and keep favorites across filter changes.

### Completion criteria

- Keep query, category, page, and favorite IDs as source state.
- Derive the filtered list, page count, safe page, and visible slice during render.
- Reset page to one inside search and category handlers without using an effect.
- Toggle favorites immutably and expose pressed state with `aria-pressed`.

### Edge cases

- No matching exhibits
- A filter reduces the number of pages while the current page was higher
- Removing and restoring filters must preserve favorites

**Estimated time:** 50–65 minutes

## How to reason — interviewer questions

- Which values are state and which are derived?
- Why reset the page in filter handlers?
- Why calculate a safe page even after resetting?
- Why store favorite IDs instead of copied exhibit objects?

## Example first-person candidate answers

- Only user choices belong in state. Filtered results, page count, and visible records are pure calculations from those choices and the source data.
- Changing filters can invalidate the current page. I reset it in the same event that changes the filter, so I do not need useEffect.
- The safe page is a defensive calculation that keeps slicing and navigation correct even if the data changes independently.
- IDs are the minimal source of truth. Exhibit details remain in the canonical data array and cannot become stale inside favorites.

## Step-by-step breakdown

1. Filter by normalized title and selected category.
2. Calculate page count with `Math.ceil` and clamp the current page.
3. Slice only the records for the visible page.
4. Reset pagination when filters change.
5. Toggle an ID with a functional immutable state update.

### Common mistakes

- Storing the filtered list in state.
- Leaving the user on an empty page after filtering.
- Mutating the favorite IDs array.
- Using array indexes as keys.

### Manual checks

- Navigate to page two, then type a query; the page returns to one.
- Choose a category with fewer records and verify navigation boundaries.
- Favorite an exhibit, change filters, and verify the favorite count persists.
- Search for an impossible title and verify the empty state.

### Alternative

Extract filtering and pagination into pure helper functions. This is preferable when the same rules need unit tests or reuse across multiple screens; inline derivation is compact for this exercise.

## Full working code

### `src/App.jsx`

```jsx
import { useState } from "react";

const exhibits = [
  { id: 1, title: "Moon Rock Sample", category: "Space", year: 1971 },
  { id: 2, title: "Analytical Engine Model", category: "Computing", year: 1871 },
  { id: 3, title: "Deep Sea Camera", category: "Ocean", year: 1960 },
  { id: 4, title: "Apollo Guidance Computer", category: "Computing", year: 1966 },
  { id: 5, title: "Coral Reef Archive", category: "Ocean", year: 2020 },
  { id: 6, title: "Mars Rover Wheel", category: "Space", year: 2004 },
  { id: 7, title: "Mechanical Calculator", category: "Computing", year: 1642 },
  { id: 8, title: "Satellite Weather Map", category: "Space", year: 1978 },
];

const pageSize = 3;

export default function App() {
  // Store only user choices. Filtered and paginated results are derived below.
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const normalizedQuery = query.trim().toLowerCase();
  // Derive matching records from source data on every render.
  const filtered = exhibits.filter(exhibit => {
    const matchesQuery = exhibit.title.toLowerCase().includes(normalizedQuery);
    const matchesCategory = category === "all" || exhibit.category === category;
    return matchesQuery && matchesCategory;
  });

  // Keep at least one logical page so navigation labels remain meaningful.
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  // Clamp defensively in case the current page exceeds the new result range.
  const safePage = Math.min(page, pageCount);
  // slice returns only the records for the current page without mutating data.
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function updateQuery(event) {
    setQuery(event.target.value);
    // A changed filter starts navigation from the first result page.
    setPage(1);
  }

  function updateCategory(event) {
    setCategory(event.target.value);
    setPage(1);
  }

  function toggleFavorite(id) {
    // Functional update reads the latest IDs and returns a new array.
    setFavoriteIds(current =>
      current.includes(id) ? current.filter(itemId => itemId !== id) : [...current, id],
    );
  }

  return (
    <main>
      <h1>Museum collection explorer</h1>
      <label>Search <input value={query} onChange={updateQuery} /></label>
      <label>Category
        <select value={category} onChange={updateCategory}>
          <option value="all">All</option><option>Space</option><option>Computing</option><option>Ocean</option>
        </select>
      </label>

      <p>{filtered.length} exhibits · {favoriteIds.length} favorites</p>
      {visible.length ? (
        <ul>
          {visible.map(exhibit => {
            const isFavorite = favoriteIds.includes(exhibit.id);
            return (
              <li key={exhibit.id}>
                <strong>{exhibit.title}</strong> — {exhibit.category}, {exhibit.year}
                <button onClick={() => toggleFavorite(exhibit.id)} aria-pressed={isFavorite}>
                  {isFavorite ? "Remove favorite" : "Add favorite"}
                </button>
              </li>
            );
          })}
        </ul>
      ) : <p>No exhibits match your filters.</p>}

      <nav aria-label="Collection pages">
        <button onClick={() => setPage(current => Math.max(1, current - 1))} disabled={safePage === 1}>Previous</button>
        <span> Page {safePage} of {pageCount} </span>
        <button onClick={() => setPage(current => Math.min(pageCount, current + 1))} disabled={safePage === pageCount}>Next</button>
      </nav>
    </main>
  );
}

```
