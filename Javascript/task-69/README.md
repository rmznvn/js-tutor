# JavaScript Task 69 — Cloud Storage Inventory

**Difficulty:** junior+  
**Main topic:** `flatMap`, `reduce`, `some`, and `every`  
**Supporting topics:** `filter`, non-mutating sorting, number validation, DOM rendering

## Conditions

### User scenario

A storage dashboard receives folders containing file arrays. Build a report that flattens the data, filters by a minimum size, sorts largest first, totals storage, and reports quality flags.

### Completion criteria

- Flatten folders into file records that also contain the folder name.
- Filter by a non-negative minimum size and sort without mutating the flattened array.
- Show total size, whether a 1 GB+ file exists, and whether every displayed file has an extension.

### Edge cases

- An empty folder or completely empty input
- An invalid or negative threshold
- No matching files; remember that `every([])` returns `true`, but the UI should still show an empty message

**Estimated time:** 40–55 minutes

## How to reason — interviewer questions

- Why is `flatMap` suitable for this data shape?
- Why use `some` and `every` instead of manual flags?
- Does `sort` mutate, and how do you avoid changing source data?
- What should happen when the threshold is `NaN`?

## Example candidate answers

- Each folder maps to an array of enriched files, and I need one flat array. `flatMap` expresses those two operations together for one nesting level.
- `some` directly answers whether at least one large file exists; `every` directly answers whether all visible files pass the extension rule. The methods state the business question clearly and short-circuit.
- `sort` mutates its array. I choose `toSorted` so the preceding array remains unchanged. If support is uncertain, I use `[...files].sort(...)`.
- I normalize an invalid or negative threshold to zero. This gives the function a predictable boundary rather than silently filtering everything.

## Step-by-step breakdown

1. Flatten and enrich each file with its parent folder name.
2. Normalize the numeric threshold.
3. Filter valid sizes, then create a descending sorted result.
4. Derive total and boolean facts from the same visible list, then render.

### Common mistakes

- Using `map` and leaving a nested array.
- Calling mutating `sort` on shared input.
- Reading a number input as a string and comparing without conversion.

### Manual checks

- Use 0: all valid files appear largest first.
- Use 1000: only the video remains.
- Use a very large number: the explicit empty state appears.

### Alternative

Use nested `for...of` loops and push enriched records into an array. That is easier to debug step by step and supports more complex branching; the method chain is more declarative for this compact transformation.

## Full working code

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Storage inventory</title></head>
  <body>
    <h1>Cloud storage inventory</h1>
    <label>Minimum size in MB <input id="minimum" type="number" min="0" value="0" /></label>
    <button id="analyze">Analyze files</button>
    <p id="summary"></p><ul id="files"></ul>
    <script src="script.js"></script>
  </body>
</html>

```

### `script.js`

```js
const folders = [
  { name: "Design", files: [{ id: 1, name: "hero.psd", sizeMB: 840 }, { id: 2, name: "logo.svg", sizeMB: 2 }] },
  { name: "Research", files: [{ id: 3, name: "interviews.mp4", sizeMB: 1250 }, { id: 4, name: "notes.txt", sizeMB: 0.4 }] },
  { name: "Archive", files: [] },
];

const minimumInput = document.querySelector("#minimum");
const analyzeButton = document.querySelector("#analyze");
const summary = document.querySelector("#summary");
const fileList = document.querySelector("#files");

function buildInventory(sourceFolders, minimumSize = 0) {
  const safeMinimum = Number.isFinite(minimumSize) && minimumSize >= 0 ? minimumSize : 0;

  // flatMap turns each folder into file records and flattens the one-level result.
  const allFiles = sourceFolders.flatMap(folder =>
    folder.files.map(file => ({ ...file, folder: folder.name }))
  );

  // filter returns only files that meet the threshold; toSorted preserves allFiles.
  const visibleFiles = allFiles
    .filter(file => Number.isFinite(file.sizeMB) && file.sizeMB >= safeMinimum)
    .toSorted((a, b) => b.sizeMB - a.sizeMB);

  const totalMB = visibleFiles.reduce((sum, file) => sum + file.sizeMB, 0);
  const hasLargeFile = visibleFiles.some(file => file.sizeMB >= 1000);
  const allHaveExtensions = visibleFiles.every(file => file.name.includes("."));

  return { visibleFiles, totalMB, hasLargeFile, allHaveExtensions };
}

function renderInventory() {
  const minimum = Number(minimumInput.value);
  const report = buildInventory(folders, minimum);

  fileList.replaceChildren();
  report.visibleFiles.forEach(file => {
    const item = document.createElement("li");
    item.textContent = `${file.name} — ${file.folder} — ${file.sizeMB} MB`;
    fileList.append(item);
  });

  summary.textContent = report.visibleFiles.length
    ? `${report.visibleFiles.length} files, ${report.totalMB.toFixed(1)} MB total. 1 GB+ file: ${report.hasLargeFile ? "yes" : "no"}. Valid extensions: ${report.allHaveExtensions ? "yes" : "no"}.`
    : "No files match the current threshold.";
}

analyzeButton.addEventListener("click", renderInventory);
renderInventory();

// Compatibility fallback when toSorted is unavailable:
// const sorted = [...allFiles].sort((a, b) => b.sizeMB - a.sizeMB);

```
