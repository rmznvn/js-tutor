import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RecipientField({ label, recipients, allRecipients, onAdd, onRemove }) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  function submitRecipient(event) {
    event.preventDefault();
    const normalizedEmail = draft.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (allRecipients.includes(normalizedEmail)) {
      setError("This recipient is already included.");
      return;
    }

    onAdd(normalizedEmail);
    setDraft("");
    setError("");
  }

  return (
    <section>
      <h2>{label}</h2>
      <form onSubmit={submitRecipient}>
        <input
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setError("");
          }}
          placeholder="name@example.com"
          aria-label={`Add ${label} recipient`}
        />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error">{error}</p>}

      {recipients.length === 0 ? (
        <p>No recipients.</p>
      ) : (
        <ul className="chips">
          {recipients.map((email) => (
            <li key={email}>
              {email}
              <button type="button" onClick={() => onRemove(email)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function App() {
  const [toRecipients, setToRecipients] = useState([]);
  const [ccRecipients, setCcRecipients] = useState([]);
  const [sent, setSent] = useState(false);

  const allRecipients = [...toRecipients, ...ccRecipients];

  function addTo(email) {
    setToRecipients((current) => [...current, email]);
    setSent(false);
  }

  function addCc(email) {
    setCcRecipients((current) => [...current, email]);
    setSent(false);
  }

  function removeTo(email) {
    setToRecipients((current) => current.filter((item) => item !== email));
    setSent(false);
  }

  function removeCc(email) {
    setCcRecipients((current) => current.filter((item) => item !== email));
    setSent(false);
  }

  function reviewEmail() {
    if (toRecipients.length === 0) return;
    setSent(true);
  }

  return (
    <main>
      <h1>Email recipient editor</h1>
      <RecipientField
        label="To"
        recipients={toRecipients}
        allRecipients={allRecipients}
        onAdd={addTo}
        onRemove={removeTo}
      />
      <RecipientField
        label="CC"
        recipients={ccRecipients}
        allRecipients={allRecipients}
        onAdd={addCc}
        onRemove={removeCc}
      />

      <p>{allRecipients.length} unique recipient(s)</p>
      <button type="button" disabled={toRecipients.length === 0} onClick={reviewEmail}>
        Review email
      </button>
      {sent && <p aria-live="polite">Recipient list is ready. No email was sent.</p>}
    </main>
  );
}
