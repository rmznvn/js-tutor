const applicants = [
  { id: 1, name: "Ava Stone", stage: " Interview ", score: 84 },
  { id: 2, name: "Leo Park", stage: "SCREENING", score: 72 },
  { id: 3, name: "Mina Cole", stage: "interview", score: 91 },
  { id: 4, name: "Noah Reed", stage: "", score: 65 },
  { id: 5, name: "Ivy Chen", stage: "screening", score: 88 },
];

function normalizeApplicants(items) {
  return items.map((applicant) => ({
    ...applicant,
    stage: applicant.stage?.trim().toLowerCase() || "unassigned",
  }));
}

function groupByStage(items) {
  // Object.groupBy is concise but is not available in every older browser.
  if (typeof Object.groupBy === "function") {
    return Object.groupBy(items, (applicant) => applicant.stage);
  }

  // Compatible fallback: build an object without a prototype so arbitrary
  // stage names cannot collide with inherited object properties.
  return items.reduce((groups, applicant) => {
    groups[applicant.stage] ??= [];
    groups[applicant.stage].push(applicant);
    return groups;
  }, Object.create(null));
}

function sortByScoreWithoutMutation(items) {
  const compare = (first, second) => second.score - first.score;
  return typeof items.toSorted === "function"
    ? items.toSorted(compare)
    : [...items].sort(compare);
}

function buildPipeline(items) {
  const normalized = normalizeApplicants(items);
  const groups = groupByStage(normalized);

  return Object.entries(groups)
    .map(([stage, candidates]) => ({
      stage,
      candidates: sortByScoreWithoutMutation(candidates),
      averageScore:
        candidates.reduce((sum, candidate) => sum + candidate.score, 0) /
        candidates.length,
    }))
    .sort((first, second) => first.stage.localeCompare(second.stage));
}

const pipeline = buildPipeline(applicants);
const pipelineRoot = document.querySelector("#pipeline");

pipeline.forEach((group) => {
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  heading.textContent = `${group.stage} — ${group.candidates.length} candidate(s), average ${group.averageScore.toFixed(1)}`;

  const list = document.createElement("ol");
  group.candidates.forEach((candidate) => {
    const item = document.createElement("li");
    item.textContent = `${candidate.name}: ${candidate.score}`;
    list.append(item);
  });

  section.append(heading, list);
  pipelineRoot.append(section);
});
