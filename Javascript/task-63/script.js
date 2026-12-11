const documents = [
  { id: "DOC-1", title: "Privacy policy" },
  { id: "DOC-2", title: "Launch checklist" },
  { id: "DOC-3", title: "API guide" },
  { id: "DOC-4", title: "Support handbook" },
];

const assignments = [
  { documentId: "DOC-1", reviewer: "Mina" },
  { documentId: "DOC-2", reviewer: "Leo" },
  { documentId: "DOC-2", reviewer: "Leo" }, // harmless duplicate
  { documentId: "DOC-2", reviewer: "Ava" }, // conflicting reviewer
  { documentId: "DOC-404", reviewer: "Mina" }, // unknown document
];

function auditAssignments(documentList, assignmentList) {
  // A Set gives fast membership checks for valid document IDs.
  const validDocumentIds = new Set(documentList.map((document) => document.id));

  // Map document IDs to their accepted reviewer.
  const ownerByDocument = new Map();

  // Map each reviewer to a Set so duplicate rows do not inflate workload.
  const workloadByReviewer = new Map();
  const conflicts = [];
  const invalidAssignments = [];

  assignmentList.forEach(({ documentId, reviewer }) => {
    if (!validDocumentIds.has(documentId)) {
      invalidAssignments.push({ documentId, reviewer });
      return;
    }

    const currentOwner = ownerByDocument.get(documentId);
    if (currentOwner && currentOwner !== reviewer) {
      conflicts.push({ documentId, reviewers: [currentOwner, reviewer] });
      return;
    }

    ownerByDocument.set(documentId, reviewer);

    // Create a Set only for a reviewer not seen before.
    if (!workloadByReviewer.has(reviewer)) {
      workloadByReviewer.set(reviewer, new Set());
    }
    workloadByReviewer.get(reviewer).add(documentId);
  });

  const unassigned = documentList.filter(
    (document) => !ownerByDocument.has(document.id),
  );

  const workload = [...workloadByReviewer].map(([reviewer, documentIds]) => ({
    reviewer,
    count: documentIds.size,
    documentIds: [...documentIds],
  }));

  return { unassigned, workload, conflicts, invalidAssignments };
}

function renderList(items, getLabel) {
  const list = document.createElement("ul");
  if (items.length === 0) {
    const item = document.createElement("li");
    item.textContent = "None";
    list.append(item);
    return list;
  }

  items.forEach((value) => {
    const item = document.createElement("li");
    item.textContent = getLabel(value);
    list.append(item);
  });
  return list;
}

function renderSection(title, items, getLabel) {
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  heading.textContent = title;
  section.append(heading, renderList(items, getLabel));
  return section;
}

const report = auditAssignments(documents, assignments);
const reportRoot = document.querySelector("#report");

reportRoot.append(
  renderSection("Reviewer workload", report.workload, (item) =>
    `${item.reviewer}: ${item.count} document(s) — ${item.documentIds.join(", ")}`,
  ),
  renderSection("Unassigned documents", report.unassigned, (item) =>
    `${item.id}: ${item.title}`,
  ),
  renderSection("Conflicts", report.conflicts, (item) =>
    `${item.documentId}: ${item.reviewers.join(" and ")}`,
  ),
  renderSection("Invalid assignments", report.invalidAssignments, (item) =>
    `${item.documentId} assigned to ${item.reviewer}`,
  ),
);
