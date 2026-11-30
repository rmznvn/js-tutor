import { useState } from "react";

const initialRules = [
  { id: 1, event: "Build failed", channel: "Email" },
];

function RuleForm({ onAdd }) {
  const [event, setEvent] = useState("Build failed");
  const [channel, setChannel] = useState("Email");

  function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    const added = onAdd({ event, channel });
    // Keep the selected values when a duplicate is rejected so the user can adjust them.
    if (added) {
      setEvent("Build failed");
      setChannel("Email");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Event
        <select value={event} onChange={(e) => setEvent(e.target.value)}>
          <option>Build failed</option>
          <option>New comment</option>
          <option>Invoice paid</option>
        </select>
      </label>
      <label>
        Channel
        <select value={channel} onChange={(e) => setChannel(e.target.value)}>
          <option>Email</option>
          <option>Slack</option>
          <option>SMS</option>
        </select>
      </label>
      <button type="submit">Add rule</button>
    </form>
  );
}

export default function App() {
  const [rules, setRules] = useState(initialRules);
  const [message, setMessage] = useState("");

  function addRule(candidate) {
    const duplicate = rules.some(
      (rule) => rule.event === candidate.event && rule.channel === candidate.channel,
    );
    if (duplicate) {
      setMessage("That event and channel combination already exists.");
      return false;
    }

    setRules((currentRules) => [
      ...currentRules,
      { ...candidate, id: crypto.randomUUID() },
    ]);
    setMessage("Rule added.");
    return true;
  }

  function removeRule(ruleId) {
    setRules((currentRules) => currentRules.filter((rule) => rule.id !== ruleId));
    setMessage("Rule removed.");
  }

  return (
    <main>
      <h1>Notification rules</h1>
      <RuleForm onAdd={addRule} />
      <p role="status">{message}</p>
      {rules.length === 0 ? (
        <p>No notification rules.</p>
      ) : (
        <ul>
          {rules.map((rule) => (
            <li key={rule.id}>
              {rule.event} → {rule.channel}{" "}
              <button type="button" onClick={() => removeRule(rule.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <p>{rules.length} rule(s)</p>
    </main>
  );
}
