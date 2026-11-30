const files = [
  { id: 1, name: "raw-video.mov", bytes: "9007199254740993" },
  { id: 2, name: "archive.zip", bytes: "2500000000000000" },
  { id: 3, name: "broken.tmp", bytes: "unknown" },
];

function parseBytes(value) {
  // BigInt throws for invalid text, so validate the decimal shape first.
  return /^\d+$/.test(value) ? BigInt(value) : null;
}

function prepareStorageReport(items, quotaText, locale = "en-GB") {
  const quota = parseBytes(quotaText);
  if (quota === null || quota === 0n) throw new Error("Quota must be a positive integer string.");

  const formatter = new Intl.NumberFormat(locale);
  const validFiles = [];
  const invalidFiles = [];

  items.forEach((file) => {
    const bytes = parseBytes(file.bytes);
    if (bytes === null) invalidFiles.push({ ...file, error: "Invalid byte count" });
    else validFiles.push({ ...file, bytesValue: bytes, formattedBytes: formatter.format(bytes) });
  });

  const total = validFiles.reduce((sum, file) => sum + file.bytesValue, 0n);
  // Calculate tenths of a percent entirely with BigInt; no precision is lost.
  const percentageTenths = (total * 1000n) / quota;
  const percentage = `${percentageTenths / 10n}.${percentageTenths % 10n}%`;

  return {
    validFiles,
    invalidFiles,
    total,
    overQuota: total > quota,
    message: `${formatter.format(total)} of ${formatter.format(quota)} bytes (${percentage})`,
  };
}

function renderReport(report) {
  document.querySelector("#usage").textContent = report.message + (report.overQuota ? " — quota exceeded" : "");
  const list = document.querySelector("#files");
  list.replaceChildren();

  [...report.validFiles, ...report.invalidFiles].forEach((file) => {
    const item = document.createElement("li");
    item.textContent = file.error ? `${file.name}: ${file.error}` : `${file.name}: ${file.formattedBytes} bytes`;
    list.append(item);
  });
}

renderReport(prepareStorageReport(files, "12000000000000000"));

// Debug checkpoint: 1n + 1 throws because BigInt and Number cannot be mixed.
// Convert deliberately or keep the complete calculation in one numeric domain.
