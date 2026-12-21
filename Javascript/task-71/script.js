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
