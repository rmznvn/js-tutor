import { useState } from "react";

const slots = [
  { id: "mon-10", label: "Monday, 10:00", interviewer: "Ava" },
  { id: "mon-14", label: "Monday, 14:00", interviewer: "Leo" },
  { id: "tue-11", label: "Tuesday, 11:00", interviewer: "Mina" },
  { id: "wed-15", label: "Wednesday, 15:00", interviewer: "Noah" },
];

const MAX_CHOICES = 3;

function SlotOption({ slot, selected, disabled, priority, onToggle }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={selected}
          disabled={disabled}
          onChange={() => onToggle(slot.id)}
        />
        {slot.label} with {slot.interviewer}
      </label>
      {priority !== null && <span> Priority #{priority}</span>}
    </li>
  );
}

export default function App() {
  // Order in this array represents the order in which preferences were chosen.
  const [selectedIds, setSelectedIds] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  function toggleSlot(slotId) {
    setSubmitted(false);
    setSelectedIds((current) => {
      if (current.includes(slotId)) {
        return current.filter((id) => id !== slotId);
      }

      if (current.length >= MAX_CHOICES) return current;
      return [...current, slotId];
    });
  }

  const selectedSlots = selectedIds
    .map((id) => slots.find((slot) => slot.id === id))
    .filter(Boolean);

  function submitPreferences(event) {
    event.preventDefault();
    if (selectedIds.length !== MAX_CHOICES) return;
    setSubmitted(true);
  }

  return (
    <main>
      <h1>Interview slot preferences</h1>
      <p>Choose exactly {MAX_CHOICES} slots. Selection order sets priority.</p>

      <form onSubmit={submitPreferences}>
        <ul>
          {slots.map((slot) => {
            const selectedIndex = selectedIds.indexOf(slot.id);
            const selected = selectedIndex !== -1;
            const limitReached = selectedIds.length >= MAX_CHOICES;

            return (
              <SlotOption
                key={slot.id}
                slot={slot}
                selected={selected}
                disabled={!selected && limitReached}
                priority={selected ? selectedIndex + 1 : null}
                onToggle={toggleSlot}
              />
            );
          })}
        </ul>

        <p>{selectedIds.length} of {MAX_CHOICES} selected</p>
        <button type="submit" disabled={selectedIds.length !== MAX_CHOICES}>
          Save preferences
        </button>
      </form>

      {selectedSlots.length > 0 && (
        <section>
          <h2>Preference order</h2>
          <ol>
            {selectedSlots.map((slot) => (
              <li key={slot.id}>{slot.label} with {slot.interviewer}</li>
            ))}
          </ol>
        </section>
      )}

      {submitted && <p aria-live="polite">Preferences saved.</p>}
    </main>
  );
}
