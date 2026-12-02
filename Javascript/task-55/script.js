const registered = ["ava@example.com", "NOAH@example.com", "mia@example.com", "ava@example.com"];
const checkedIn = ["noah@example.com", "liam@example.com", "mia@example.com"];

function normalizeEmails(items) {
  return new Set(items.map((email) => email.trim().toLowerCase()).filter(Boolean));
}

// Compatible helpers avoid depending on newer Set.prototype methods.
function intersection(left, right) {
  return new Set([...left].filter((value) => right.has(value)));
}

function difference(left, right) {
  return new Set([...left].filter((value) => !right.has(value)));
}

function reconcileAttendees(registeredItems, checkedInItems) {
  const registeredSet = normalizeEmails(registeredItems);
  const checkedInSet = normalizeEmails(checkedInItems);

  return {
    present: [...intersection(registeredSet, checkedInSet)].sort(),
    absent: [...difference(registeredSet, checkedInSet)].sort(),
    unregistered: [...difference(checkedInSet, registeredSet)].sort(),
  };
}

function renderGroup(container, title, values) {
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  heading.textContent = `${title} (${values.length})`;
  section.append(heading);
  const list = document.createElement("ul");
  (values.length ? values : ["None"]).forEach((value) => {
    const item = document.createElement("li");
    item.textContent = value;
    list.append(item);
  });
  section.append(list);
  container.append(section);
}

const report = reconcileAttendees(registered, checkedIn);
const container = document.querySelector("#report");
renderGroup(container, "Present", report.present);
renderGroup(container, "Absent", report.absent);
renderGroup(container, "Unregistered", report.unregistered);
