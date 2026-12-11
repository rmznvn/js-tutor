import { useState } from "react";

const initialAssignments = [
  { id: 1, title: "JavaScript quiz", weight: 0.25, grade: "82" },
  { id: 2, title: "React project", weight: 0.45, grade: "" },
  { id: 3, title: "Final interview", weight: 0.3, grade: "" },
];

function GradeRow({ assignment, onGradeChange }) {
  const numericGrade = Number(assignment.grade);
  const isInvalid =
    assignment.grade !== "" &&
    (!Number.isFinite(numericGrade) || numericGrade < 0 || numericGrade > 100);

  return (
    <li>
      <label>
        {assignment.title} ({assignment.weight * 100}%)
        <input
          type="number"
          min="0"
          max="100"
          value={assignment.grade}
          onChange={(event) => onGradeChange(assignment.id, event.target.value)}
          aria-invalid={isInvalid}
        />
      </label>
      {isInvalid && <span className="error"> Enter a grade from 0 to 100.</span>}
    </li>
  );
}

function getLetterGrade(total) {
  if (total >= 90) return "A";
  if (total >= 80) return "B";
  if (total >= 70) return "C";
  if (total >= 60) return "D";
  return "F";
}

export default function App() {
  // Keep input values as strings so a controlled input can be temporarily empty.
  const [assignments, setAssignments] = useState(initialAssignments);

  function updateGrade(assignmentId, nextGrade) {
    setAssignments((current) =>
      current.map((assignment) =>
        assignment.id === assignmentId
          ? { ...assignment, grade: nextGrade }
          : assignment,
      ),
    );
  }

  const gradesAreComplete = assignments.every((assignment) => {
    const grade = Number(assignment.grade);
    return (
      assignment.grade !== "" &&
      Number.isFinite(grade) &&
      grade >= 0 &&
      grade <= 100
    );
  });

  // The weighted result is derived rather than stored as duplicate state.
  const weightedTotal = gradesAreComplete
    ? assignments.reduce(
        (sum, assignment) => sum + Number(assignment.grade) * assignment.weight,
        0,
      )
    : null;

  return (
    <main>
      <h1>Course grade calculator</h1>
      <ul>
        {assignments.map((assignment) => (
          <GradeRow
            key={assignment.id}
            assignment={assignment}
            onGradeChange={updateGrade}
          />
        ))}
      </ul>

      {weightedTotal === null ? (
        <p>Enter every valid grade to calculate the result.</p>
      ) : (
        <p className="result">
          Weighted result: {weightedTotal.toFixed(1)}% · Grade {getLetterGrade(weightedTotal)}
        </p>
      )}
    </main>
  );
}
