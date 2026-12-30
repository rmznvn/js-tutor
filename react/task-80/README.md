# Video chapter timeline editor

## Conditions

Early middle · 40–50 min

**Topics:** Derived intervals, immutable insertion/sorting and removal; supporting: controlled input, validation, stable keys, optional chaining.

A 180-second training video has chapters at seconds 0 (Introduction), 60 (Demonstration), and 140 (Summary). Build an editor that accepts a non-blank title and an unused whole start second from 1 to 179. Insert in sorted order. Show each chapter start, end and duration based on its successor or video end. Allow removal except for start zero, which anchors the timeline.

**Edge cases:** Duplicate or out-of-range start is rejected; inserting a chapter changes the preceding duration; deleting a chapter merges its time into the previous chapter, without altering video length.

## How to reason — interviewer questions

Which values are state and which are derived? Can start time be a reliable key here? Where should sorting happen? What changes when a middle chapter is removed?

## Example first-person candidate answers

> I store only title and start in each chapter; end and duration are determined by the next start, or the video length for the last chapter. Start is a stable unique key under these rules because starts cannot be edited or duplicated. I sort a new array only when adding. On removal the previous chapter automatically extends, because its next neighbor has changed. I would check that every interval is positive and all durations still sum to 180 seconds.

## Walkthrough, mistakes and manual checks

1. Store sorted chapters and two draft fields. 2. Derive validity from the title, integer range and uniqueness. 3. Append and sort a fresh array inside a functional state update. 4. Derive each end and duration while rendering. 5. Prevent deletion of the zero anchor in both UI and handler. Common mistakes: storing stale durations, sorting state directly, accepting duplicate starts, using index keys. Checks: insert at 30 -> 30, 30, 80, 40 seconds; delete 60 -> 30, 110, 40 seconds; reject 0, 180 and duplicate 140.

**Alternative:** Use a separate immutable ID rather than start as key if the editor later supports editing start times. It keeps component identity stable across start edits but adds another field that this fixed-start exercise does not need.

## Full working code

### src/App.jsx

```jsx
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
```
