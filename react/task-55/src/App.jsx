import { useState } from "react";

const lessons = [
  { id: "html", title: "Semantic HTML", prerequisites: [] },
  { id: "forms", title: "Accessible forms", prerequisites: ["html"] },
  { id: "validation", title: "Form validation", prerequisites: ["forms"] },
  { id: "project", title: "Checkout project", prerequisites: ["forms", "validation"] },
];

export default function App() {
  const [completedIds, setCompletedIds] = useState([]);

  function toggleLesson(lessonId) {
    setCompletedIds((currentIds) =>
      currentIds.includes(lessonId)
        ? currentIds.filter((id) => id !== lessonId)
        : [...currentIds, lessonId],
    );
  }

  const lessonStates = lessons.map((lesson) => {
    const completed = completedIds.includes(lesson.id);
    // every expresses that all prerequisites must be complete.
    const unlocked = lesson.prerequisites.every((id) => completedIds.includes(id));
    return { ...lesson, completed, unlocked };
  });

  const completedCount = lessonStates.filter((lesson) => lesson.completed).length;

  return (
    <main>
      <h1>Learning path</h1>
      <p>{completedCount} of {lessons.length} lessons complete</p>
      <ul>
        {lessonStates.map((lesson) => (
          <li key={lesson.id}>
            <label>
              <input type="checkbox" checked={lesson.completed}
                disabled={!lesson.unlocked && !lesson.completed}
                onChange={() => toggleLesson(lesson.id)} />
              {lesson.title}
            </label>
            {!lesson.unlocked && !lesson.completed && <span> — Locked</span>}
          </li>
        ))}
      </ul>
    </main>
  );
}
