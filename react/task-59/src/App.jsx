import { useState } from "react";

const normalize = (value) => value.trim().toLowerCase();

export default function App() {
  const [question, setQuestion] = useState("Which feature should we build next?");
  const [optionDraft, setOptionDraft] = useState("");
  const [options, setOptions] = useState(["Dark mode", "Offline access"]);
  const [message, setMessage] = useState("");

  function addOption(event) {
    event.preventDefault();
    const trimmed = optionDraft.trim();
    if (!trimmed) return setMessage("Enter an option.");
    if (options.length >= 5) return setMessage("A poll can have at most five options.");
    if (options.some((option) => normalize(option) === normalize(trimmed))) {
      return setMessage("That option already exists.");
    }

    setOptions((current) => [...current, trimmed]);
    setOptionDraft("");
    setMessage("Option added.");
  }

  function removeOption(optionToRemove) {
    setOptions((current) => current.filter((option) => option !== optionToRemove));
    setMessage("Option removed.");
  }

  const canPublish = question.trim().length >= 10 && options.length >= 2;

  return (
    <main>
      <h1>Poll builder</h1>
      <label>
        Question
        <input value={question} onChange={(event) => setQuestion(event.target.value)} />
      </label>
      <form onSubmit={addOption}>
        <label>
          New option
          <input value={optionDraft} onChange={(event) => setOptionDraft(event.target.value)} />
        </label>
        <button type="submit">Add option</button>
      </form>
      <ul>
        {options.map((option) => (
          <li key={option}>
            {option}{" "}
            <button type="button" onClick={() => removeOption(option)}>Remove</button>
          </li>
        ))}
      </ul>
      <p role="status">{message}</p>
      <button type="button" disabled={!canPublish}>Publish poll</button>
      {!canPublish && <p>Use a question of at least 10 characters and 2–5 options.</p>}
    </main>
  );
}
