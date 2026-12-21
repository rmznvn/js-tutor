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
