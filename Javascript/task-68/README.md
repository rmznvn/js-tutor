# JavaScript Task 68 — Multi-brand Notification Formatter

**Difficulty:** confident junior+  
**Main topic:** `this`, `call`, and `apply`  
**Supporting topics:** regular vs arrow functions, DOM forms, default parameters, validation

## Conditions

### User scenario

A product team runs two branded applications. An operator enters a notification title and priority, and the same formatter must produce a brand-specific message without duplicating formatting logic.

### Completion criteria

- Select a brand, enter a title, and choose normal or urgent priority.
- Borrow one regular method with `call` or `apply` so the selected brand becomes `this`.
- Reject a title containing only whitespace and render valid notices newest first.

### Edge cases

- Whitespace-only title
- Normal priority must not add an urgent label
- Unknown brand keys must never be dereferenced

**Estimated time:** 35–50 minutes

## How to reason — interviewer questions

- What should own the formatting behavior, and what should be supplied as `this`?
- Why must the borrowed formatter be a regular function?
- When would you choose `call` instead of `apply`?
- What does `form.reset()` change, and what application data remains?

## Example candidate answers

- I keep one formatter method and put brand-specific values in separate objects. The selected brand becomes the receiver, so the method reads `this.prefix` and `this.urgentLabel`.
- I use method syntax, which creates a regular function. Its `this` is decided by the call site. An arrow function would capture lexical `this`, so `call` and `apply` could not replace it.
- I use `apply` when the arguments already exist in an array. With separate values I would use `call(brand, title, priority)`.
- I reset native form controls only after a successful notice. The rendered list is separate DOM state, so it remains visible.

## Step-by-step breakdown

1. Model brands as data and keep the algorithm in one method.
2. Normalize the title with `trim()` and return an empty string for invalid input.
3. Use `apply(brand, args)` to set the receiver and pass the argument array.
4. Create the result element only after validation succeeds.

### Common mistakes

- Writing the formatter as an arrow function and expecting `apply` to change `this`.
- Calling the detached method without a receiver.
- Using `innerHTML` for user text instead of `textContent`.

### Manual checks

- Submit spaces: an error appears and no list item is added.
- Submit a normal Northstar notice: it has `[NS]` and no urgent suffix.
- Submit an urgent Orbit notice: it has `[ORB]` and `URGENT`.

### Alternative

Pass the brand as an ordinary parameter: `formatNotice(brand, title, priority)`. This is explicit and often simpler in production. The receiver-based version is useful here because the exercise specifically tests `this`, `call`, and `apply`.

## Full working code

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Brand notice formatter</title></head>
  <body>
    <h1>Multi-brand notification formatter</h1>
    <form id="notice-form">
      <label>Brand <select id="brand"><option value="northstar">Northstar</option><option value="orbit">Orbit</option></select></label>
      <label>Title <input id="title" required /></label>
      <label>Priority <select id="priority"><option value="normal">Normal</option><option value="urgent">Urgent</option></select></label>
      <button>Format notice</button>
    </form>
    <p id="error" role="alert"></p><ul id="notices"></ul>
    <script src="script.js"></script>
  </body>
</html>

```

### `script.js`

```js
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

```
