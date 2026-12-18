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
