import { useState } from "react";

const initialForm = {
  orderNumber: "",
  purchaseDate: "",
  issueType: "",
  serialNumber: "",
  description: "",
};

function validateClaim(form) {
  const errors = {};
  const normalizedOrder = form.orderNumber.trim().toUpperCase();

  if (!/^ORD-\d{4}$/.test(normalizedOrder)) {
    errors.orderNumber = "Use the format ORD-1234.";
  }

  if (!form.purchaseDate) {
    errors.purchaseDate = "Choose the purchase date.";
  } else {
    const purchaseDate = new Date(`${form.purchaseDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const ageDays = Math.floor((today - purchaseDate) / 86_400_000);

    if (Number.isNaN(purchaseDate.getTime()) || ageDays < 0) {
      errors.purchaseDate = "The purchase date cannot be in the future.";
    } else if (ageDays > 365) {
      errors.purchaseDate = "The 365-day warranty period has expired.";
    }
  }

  if (!form.issueType) {
    errors.issueType = "Choose an issue type.";
  }

  if (form.issueType === "hardware" && !form.serialNumber.trim()) {
    errors.serialNumber = "A serial number is required for hardware claims.";
  }

  if (form.description.trim().length < 20) {
    errors.description = "Describe the issue using at least 20 characters.";
  }

  return errors;
}

function FieldError({ message }) {
  return message ? <span className="error">{message}</span> : null;
}

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [attempted, setAttempted] = useState(false);

  const errors = validateClaim(form);
  const isValid = Object.keys(errors).length === 0;

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submitClaim(event) {
    event.preventDefault();
    setAttempted(true);
  }

  return (
    <main>
      <h1>Warranty claim</h1>
      <form onSubmit={submitClaim} noValidate>
        <label>
          Order number
          <input name="orderNumber" value={form.orderNumber} onChange={updateField} />
          {attempted && <FieldError message={errors.orderNumber} />}
        </label>

        <label>
          Purchase date
          <input type="date" name="purchaseDate" value={form.purchaseDate} onChange={updateField} />
          {attempted && <FieldError message={errors.purchaseDate} />}
        </label>

        <label>
          Issue type
          <select name="issueType" value={form.issueType} onChange={updateField}>
            <option value="">Choose one</option>
            <option value="hardware">Hardware</option>
            <option value="software">Software</option>
            <option value="delivery">Delivery damage</option>
          </select>
          {attempted && <FieldError message={errors.issueType} />}
        </label>

        {form.issueType === "hardware" && (
          <label>
            Serial number
            <input name="serialNumber" value={form.serialNumber} onChange={updateField} />
            {attempted && <FieldError message={errors.serialNumber} />}
          </label>
        )}

        <label>
          Issue description
          <textarea name="description" value={form.description} onChange={updateField} />
          <small>{form.description.trim().length}/20 minimum characters</small>
          {attempted && <FieldError message={errors.description} />}
        </label>

        <button type="submit">Check claim</button>
      </form>

      {attempted && isValid && (
        <p className="success" aria-live="polite">
          Claim is eligible for review. No data was sent.
        </p>
      )}
    </main>
  );
}
