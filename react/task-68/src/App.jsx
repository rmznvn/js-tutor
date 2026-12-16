import { useState } from "react";

const cards = [
  { id: 1, question: "What does Array.prototype.map return?", answer: "A new array containing the callback results." },
  { id: 2, question: "Why should React state be treated as immutable?", answer: "New references let React detect changes and preserve predictable snapshots." },
  { id: 3, question: "What does a closure retain?", answer: "Access to bindings from its lexical environment while the function remains reachable." },
];

function Flashcard({ card, previousResult, onAnswer }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article>
      <h2>{card.question}</h2>
      {revealed ? <p>{card.answer}</p> : <p>Reveal the answer before grading yourself.</p>}

      <button type="button" onClick={() => setRevealed((current) => !current)}>
        {revealed ? "Hide answer" : "Reveal answer"}
      </button>
      <button type="button" disabled={!revealed} onClick={() => onAnswer("review")}>
        Review again
      </button>
      <button type="button" disabled={!revealed} onClick={() => onAnswer("known")}>
        I knew it
      </button>

      {previousResult && <p>Current result: {previousResult}</p>}
    </article>
  );
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState({});

  const currentCard = cards[currentIndex];
  const completedCount = Object.keys(results).length;
  const knownCount = Object.values(results).filter((result) => result === "known").length;

  function recordAnswer(result) {
    setResults((current) => ({ ...current, [currentCard.id]: result }));
  }

  function resetSession() {
    setCurrentIndex(0);
    setResults({});
  }

  return (
    <main>
      <h1>JavaScript flashcards</h1>
      <p>Card {currentIndex + 1} of {cards.length} · {completedCount} graded · {knownCount} known</p>

      <Flashcard
        key={currentCard.id}
        card={currentCard}
        previousResult={results[currentCard.id] ?? null}
        onAnswer={recordAnswer}
      />

      <div className="navigation">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((index) => index - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          disabled={currentIndex === cards.length - 1}
          onClick={() => setCurrentIndex((index) => index + 1)}
        >
          Next
        </button>
        <button type="button" onClick={resetSession}>Reset session</button>
      </div>
    </main>
  );
}
