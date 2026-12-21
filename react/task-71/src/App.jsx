import { useState } from "react";

const initialMembers = [
  { id: 1, name: "Maya Chen", email: "maya@example.com", role: "Editor" },
  { id: 2, name: "Leo Martin", email: "leo@example.com", role: "Viewer" },
];

const emptyForm = { name: "", email: "", role: "Viewer" };

function InviteModal({ members, onInvite, onClose }) {
  // The modal owns the temporary draft because it is discarded on close.
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  // Normalize once so validation and duplicate detection use the same value.
  const normalizedEmail = form.email.trim().toLowerCase();
  const nameError = submitted && !form.name.trim() ? "Name is required." : "";
  const emailError = submitted && !/^\S+@\S+\.\S+$/.test(normalizedEmail)
    ? "Enter a valid email address."
    : "";
  const duplicateError = submitted && members.some(member => member.email.toLowerCase() === normalizedEmail)
    ? "This person is already a member."
    : "";

  function updateField(event) {
    const { name, value } = event.target;
    // The input name chooses which property to replace in the new draft object.
    setForm(current => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    const isValid =
      form.name.trim() &&
      /^\S+@\S+\.\S+$/.test(normalizedEmail) &&
      !members.some(member => member.email.toLowerCase() === normalizedEmail);

    if (!isValid) return;

    // Send normalized committed data upward only after every rule passes.
    onInvite({
      name: form.name.trim(),
      email: normalizedEmail,
      role: form.role,
    });
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="invite-title">
      <h2 id="invite-title">Invite team member</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Name <input name="name" value={form.name} onChange={updateField} /></label>
        {nameError && <p role="alert">{nameError}</p>}

        <label>Email <input name="email" type="email" value={form.email} onChange={updateField} /></label>
        {(emailError || duplicateError) && <p role="alert">{emailError || duplicateError}</p>}

        <label>Role
          <select name="role" value={form.role} onChange={updateField}>
            <option>Viewer</option><option>Editor</option><option>Admin</option>
          </select>
        </label>

        <button>Send invitation</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}

export default function App() {
  // App owns committed members and the modal's visibility.
  const [members, setMembers] = useState(initialMembers);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  function handleInvite(member) {
    // Append a new object without mutating the existing members array.
    setMembers(current => [...current, { ...member, id: crypto.randomUUID() }]);
    // Closing unmounts the modal and clears its local draft state.
    setIsInviteOpen(false);
  }

  return (
    <main>
      <h1>Team access</h1>
      <button onClick={() => setIsInviteOpen(true)}>Invite member</button>
      <p>{members.length} members</p>
      <ul>{members.map(member => <li key={member.id}>{member.name} — {member.role} — {member.email}</li>)}</ul>

      {isInviteOpen && (
        <InviteModal members={members} onInvite={handleInvite} onClose={() => setIsInviteOpen(false)} />
      )}
    </main>
  );
}
