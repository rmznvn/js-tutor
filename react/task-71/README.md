# React Task 71 — Team Invitation Modal

**Difficulty:** confident junior+  
**Main topic:** controlled-form validation and lifting state  
**Supporting topics:** modal state, immutable addition, conditional rendering, child-to-parent callbacks

## Conditions

### User scenario

A team-access screen opens an invitation form in a modal. The form validates name, email, and duplicate membership before adding a new member.

### Completion criteria

- Open and close the modal using parent state.
- Keep the three form controls in one local object state.
- Show validation after submission and reject duplicate emails case-insensitively.
- Lift a valid member to the parent and add it immutably.

### Edge cases

- Whitespace-only name
- Invalid email and an email already in the list with different casing
- Cancel and reopen must start with a clean form because the modal unmounts

**Estimated time:** 45–60 minutes

## How to reason — interviewer questions

- Which state belongs in App and which belongs in the modal?
- Why normalize the email before duplicate checking?
- Why is one object state suitable for this form?
- What happens to local modal state after conditional unmounting?

## Example first-person candidate answers

- App owns members and whether the modal exists. The draft and submission status belong to the modal because no other component needs them.
- Lowercasing and trimming makes duplicate comparison independent of capitalization and accidental spaces.
- The fields form one related draft. A computed property name lets one handler update the field named by the input.
- When the modal is removed, its component instance and local state are discarded. Reopening mounts a fresh instance with the initial form.

## Step-by-step breakdown

1. Keep committed members and open state in App.
2. Render the modal conditionally.
3. Use controlled inputs and a shared change handler.
4. Derive validation messages from the draft and submitted flag.
5. Send valid normalized data to App and append a new member.

### Common mistakes

- Adding the member before all validation passes.
- Comparing raw email strings case-sensitively.
- Mutating the members array with `push`.

### Manual checks

- Submit empty fields and inspect the errors.
- Try an existing email using uppercase letters; it must still be rejected.
- Cancel after typing, reopen, and verify a clean draft.
- Submit a valid invitation and verify the member count.

### Alternative

Keep draft state in App and pass values into the modal. This preserves unfinished input when the modal closes, which is useful when accidental closure should not discard work, but it adds parent-level state.

## Full working code

### `src/App.jsx`

```jsx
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

```
