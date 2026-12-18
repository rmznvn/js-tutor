# React Task 69 — Composable Deployment Readiness Panel

**Difficulty:** confident junior+  
**Main topic:** composition with `children` and an element prop  
**Supporting topics:** `useState`, immutable updates, derived state, lists and keys, callbacks

## Conditions

### User scenario

A release dashboard needs a reusable panel around a deployment checklist. Required checks control readiness; optional checks contribute to progress but do not block deployment.

### Completion criteria

- Render checklist items from state and toggle them immutably.
- Derive progress and readiness during render; do not store duplicate derived state.
- Build a reusable `Panel` that receives body content through `children` and a button through `actions`.

### Edge cases

- No completed checks disables Reset
- Optional items may remain incomplete while readiness is true
- An empty required subset makes `every` return true; decide whether that matches the product rule

**Estimated time:** 40–55 minutes

## How to reason — interviewer questions

- Which values belong in state and which are derived?
- Why use a functional state update?
- What does composition improve here?
- Why is the item id a better key than its array index?

## Example candidate answers

- Only the checklist array is source state. Completed count and readiness are calculated from that array every render, so they cannot disagree with it.
- The new array depends on the latest array. I use the functional setter and return a new array plus a new object for the changed item.
- The panel owns layout while the parent supplies checklist content and actions. This keeps the panel reusable without adding deployment-specific props.
- The id represents item identity even if items are reordered. An index key could attach local component state to the wrong item after structural changes.

## Step-by-step breakdown

1. Store the checklist as the single source of truth.
2. Filter required checks and derive `isReady` with `every`.
3. Toggle one item using `map` and object spread.
4. Compose the generic panel with `children` and a ready-made actions element.

### Common mistakes

- Mutating `check.done` directly.
- Keeping `isReady` in separate state.
- Calling `handleToggle(item.id)` while rendering instead of passing a function.

### Manual checks

- Initially deployment is blocked.
- Complete the missing required check: readiness becomes true even if the optional item is open.
- Reset: all boxes clear, Reset disables, and deployment is blocked.

### Alternative

Give `Panel` a `renderActions` function instead of an element prop. A render function is useful when the panel must provide internal data to its caller; an element prop is simpler when the caller already has everything it needs.

## Full working code

### `src/App.jsx`

```jsx
import { useState } from "react";

const initialChecks = [
  { id: 1, label: "Production build passes", required: true, done: true },
  { id: 2, label: "Rollback instructions reviewed", required: true, done: false },
  { id: 3, label: "Release notes prepared", required: false, done: false },
];

function Panel({ title, summary, actions, children }) {
  return (
    <section>
      <header><h2>{title}</h2><p>{summary}</p></header>
      <div>{children}</div>
      <footer>{actions}</footer>
    </section>
  );
}

function ReadinessItem({ item, onToggle }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={item.done} onChange={() => onToggle(item.id)} />
        {item.label} {item.required && <strong>(required)</strong>}
      </label>
    </li>
  );
}

export default function App() {
  const [checks, setChecks] = useState(initialChecks);

  // Readiness is derived from the current list, so it cannot become stale.
  const requiredChecks = checks.filter(check => check.required);
  const completedCount = checks.filter(check => check.done).length;
  const isReady = requiredChecks.every(check => check.done);

  function handleToggle(id) {
    setChecks(current =>
      current.map(check => check.id === id ? { ...check, done: !check.done } : check)
    );
  }

  function handleReset() {
    setChecks(current => current.map(check => ({ ...check, done: false })));
  }

  const actions = <button onClick={handleReset} disabled={completedCount === 0}>Reset checklist</button>;

  return (
    <main>
      <h1>Deployment readiness</h1>
      <Panel
        title={isReady ? "Ready to deploy" : "Deployment blocked"}
        summary={`${completedCount} of ${checks.length} checks completed`}
        actions={actions}
      >
        <ul>{checks.map(item => <ReadinessItem key={item.id} item={item} onToggle={handleToggle} />)}</ul>
        {!isReady && <p role="alert">Complete every required check before deployment.</p>}
      </Panel>
    </main>
  );
}

```
