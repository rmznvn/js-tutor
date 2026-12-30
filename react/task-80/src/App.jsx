import { useState } from "react";

const duration = 180;
const initial = [
  { start: 0, title: "Introduction" },
  { start: 60, title: "Demonstration" },
  { start: 140, title: "Summary" },
];

export default function App() {
  const [chapters, setChapters] = useState(initial);
  const [title, setTitle] = useState("");
  const [rawStart, setRawStart] = useState("");

  // Keep the draft as text so clearing the field is not interpreted as zero.
  const start = Number(rawStart);
  const valid = title.trim() !== "" && /^\d+$/.test(rawStart.trim()) &&
    Number.isInteger(start) && start > 0 && start < duration &&
    !chapters.some(chapter => chapter.start === start);

  function add(event) {
    event.preventDefault();
    if (!valid) return;
    const chapter = { start, title: title.trim() };
    // Sort only a newly constructed array; the previous state stays untouched.
    setChapters(current => current.some(item => item.start === start)
      ? current
      : [...current, chapter].sort((a, b) => a.start - b.start));
    setTitle("");
    setRawStart("");
  }

  function remove(startToRemove) {
    // Zero anchors the entire timeline, so it cannot be removed.
    if (startToRemove === 0) return;
    setChapters(current => current.filter(chapter => chapter.start !== startToRemove));
  }

  return (
    <main>
      <h1>Video chapter timeline</h1>
      <p>Video length: {duration} seconds</p>
      <form onSubmit={add}>
        <label>Title <input value={title} onChange={event => setTitle(event.target.value)} /></label>
        <label>Start (seconds) <input inputMode="numeric" value={rawStart} onChange={event => setRawStart(event.target.value)} /></label>
        {!valid && (title || rawStart) && <p role="status">Enter a title and an unused whole second from 1 to 179.</p>}
        <button disabled={!valid}>Add chapter</button>
      </form>
      <ol>{chapters.map((chapter, index) => {
        // A chapter ends at the next start, or at the end of the video.
        const end = chapters[index + 1]?.start ?? duration;
        return (
          <li key={chapter.start}>
            {chapter.title}: {chapter.start}–{end}s ({end - chapter.start}s){" "}
            <button disabled={chapter.start === 0} onClick={() => remove(chapter.start)}>Remove</button>
          </li>
        );
      })}</ol>
    </main>
  );
}
