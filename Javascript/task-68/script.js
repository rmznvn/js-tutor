const brands = {
  northstar: { name: "Northstar", prefix: "NS", urgentLabel: "ACTION REQUIRED" },
  orbit: { name: "Orbit", prefix: "ORB", urgentLabel: "URGENT" },
};

const formatter = {
  // A regular method receives `this` from call/apply. An arrow method would capture lexical `this`.
  formatNotice(title, priority = "normal") {
    const cleanTitle = title.trim();
    if (!cleanTitle) return "";

    const label = priority === "urgent" ? ` — ${this.urgentLabel}` : "";
    return `[${this.prefix}] ${cleanTitle}${label}`;
  },
};

const form = document.querySelector("#notice-form");
const brandSelect = document.querySelector("#brand");
const titleInput = document.querySelector("#title");
const prioritySelect = document.querySelector("#priority");
const notices = document.querySelector("#notices");
const error = document.querySelector("#error");

form.addEventListener("submit", event => {
  event.preventDefault();

  const brand = brands[brandSelect.value];
  const args = [titleInput.value, prioritySelect.value];

  // apply passes the selected brand as `this` and spreads the array as arguments.
  const message = formatter.formatNotice.apply(brand, args);

  if (!message) {
    error.textContent = "Enter a title that contains at least one visible character.";
    return;
  }

  error.textContent = "";
  const item = document.createElement("li");
  item.textContent = `${brand.name}: ${message}`;
  notices.prepend(item);
  form.reset();
  titleInput.focus();
});

// Interview checkpoint: `call` supplies arguments separately.
console.log(formatter.formatNotice.call(brands.orbit, "Planned maintenance", "urgent"));
