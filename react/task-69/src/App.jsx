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
