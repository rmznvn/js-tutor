# JavaScript Task 71 — Conference Session Matcher

**Difficulty:** junior+  
**Main topic:** `Set` intersection and choosing a data structure  
**Supporting topics:** string normalization, `map`/`filter`, non-mutating sorting, DOM rendering

## Conditions

### User scenario

A conference attendee enters comma-separated interests. Rank sessions by how many normalized tags they share with those interests.

### Completion criteria

- Normalize and deduplicate interests with a Set.
- Calculate the intersection between attendee interests and each session’s tags.
- Remove sessions with no matches and sort by match count without mutating source data.
- Provide a fallback when native Set intersection is unavailable.

### Edge cases

- Empty input or repeated interests
- Different casing and surrounding spaces
- Several sessions with the same match count

**Estimated time:** 40–55 minutes

## How to reason — interviewer questions

- Why is Set a better model than an array for interests?
- What does intersection mean for these two collections?
- Why include a compatibility fallback?
- How do you make equal match counts deterministic?

## Example first-person candidate answers

- Interests represent unique membership, so Set removes duplicates and provides direct membership checks.
- The intersection contains only values present in both the attendee interest Set and a session tag Set. Its size becomes the match score.
- Modern Set methods may not exist in every target browser. I detect the method and fall back to filtering one Set with `has`.
- I add an alphabetical title comparison after the score comparison so ties always have stable, understandable ordering.

## Step-by-step breakdown

1. Split, trim, lowercase, and deduplicate the input.
2. Convert each session’s tags to a Set and calculate shared tags.
3. Attach the shared tags to a new session object.
4. Filter zero matches, sort the remaining records, and render an empty state when necessary.

### Common mistakes

- Comparing unnormalized strings.
- Counting duplicate interests more than once.
- Assuming all current browsers support `Set.prototype.intersection`.

### Manual checks

- Use `javascript, accessibility` and verify several ranked results.
- Repeat `javascript` multiple times; the score must not increase.
- Submit spaces only and verify the instructional empty state.

### Alternative

Use arrays and `filter(tag => interests.includes(tag))`. This is adequate for tiny collections; Set communicates uniqueness and scales better for repeated membership checks.

## Full working code

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Session matcher</title></head>
  <body>
    <h1>Conference session matcher</h1>
    <form id="matcher-form">
      <label>Your interests <input id="interests" value="javascript, accessibility" /></label>
      <button>Find sessions</button>
    </form>
    <p id="summary"></p>
    <ul id="results"></ul>
    <script src="script.js"></script>
  </body>
</html>

```

### `script.js`

```js
const sessions = [
  { id: 1, title: "Accessible Forms", tags: ["accessibility", "forms", "html"] },
  { id: 2, title: "Modern JavaScript Collections", tags: ["javascript", "sets", "maps"] },
  { id: 3, title: "Design Systems at Scale", tags: ["css", "design systems", "accessibility"] },
  { id: 4, title: "Practical WebGL", tags: ["javascript", "webgl", "graphics"] },
];

const form = document.querySelector("#matcher-form");
const interestsInput = document.querySelector("#interests");
const summary = document.querySelector("#summary");
const results = document.querySelector("#results");

function normalizeTags(value) {
  return new Set(
    value
      .split(",")
      .map(tag => tag.trim().toLowerCase())
      .filter(Boolean),
  );
}

function intersectSets(left, right) {
  // Set.prototype.intersection is modern. Use it when the browser supports it.
  if (typeof left.intersection === "function") {
    return left.intersection(right);
  }

  // Compatible fallback: keep values that also occur in the other Set.
  return new Set([...left].filter(value => right.has(value)));
}

function findMatchingSessions(sourceSessions, interests) {
  return sourceSessions
    .map(session => {
      const sessionTags = new Set(session.tags.map(tag => tag.toLowerCase()));
      const matches = intersectSets(interests, sessionTags);
      return { ...session, matches: [...matches] };
    })
    .filter(session => session.matches.length > 0)
    .toSorted((a, b) => b.matches.length - a.matches.length || a.title.localeCompare(b.title));
}

function renderMatches() {
  const interests = normalizeTags(interestsInput.value);
  const matches = findMatchingSessions(sessions, interests);

  results.replaceChildren();
  matches.forEach(session => {
    const item = document.createElement("li");
    item.textContent = `${session.title} — matches: ${session.matches.join(", ")}`;
    results.append(item);
  });

  summary.textContent = interests.size === 0
    ? "Enter at least one interest."
    : matches.length
      ? `${matches.length} matching sessions`
      : "No sessions match these interests.";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  renderMatches();
});

renderMatches();

```
