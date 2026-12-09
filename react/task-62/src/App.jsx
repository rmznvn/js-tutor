import { useState } from "react";

const voters = ["Ava", "Leo", "Mina"];
const initialFeatures = [
  { id: 1, title: "Offline mode", votes: {} },
  { id: 2, title: "Shared folders", votes: {} },
  { id: 3, title: "Calendar view", votes: {} },
];

function ScoreInput({ value, onChange }) {
  return (
    <select value={value} onChange={(event) => onChange(Number(event.target.value))}>
      <option value="0">Not voted</option>
      {[1, 2, 3, 4, 5].map((score) => (
        <option key={score} value={score}>{score}</option>
      ))}
    </select>
  );
}

function averageScore(votes) {
  const scores = Object.values(votes);
  if (scores.length === 0) return 0;
  return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

export default function App() {
  const [features, setFeatures] = useState(initialFeatures);
  const [activeVoter, setActiveVoter] = useState(voters[0]);

  function updateVote(featureId, score) {
    setFeatures((currentFeatures) =>
      currentFeatures.map((feature) => {
        if (feature.id !== featureId) return feature;

        // Copy the nested votes object so previous React state remains unchanged.
        const nextVotes = { ...feature.votes };
        if (score === 0) delete nextVotes[activeVoter];
        else nextVotes[activeVoter] = score;

        return { ...feature, votes: nextVotes };
      }),
    );
  }

  // Sorting a copy keeps the state array in its original order.
  const rankedFeatures = [...features].sort(
    (a, b) => averageScore(b.votes) - averageScore(a.votes),
  );

  return (
    <main>
      <h1>Feature priority vote</h1>
      <label>
        Voting as{" "}
        <select value={activeVoter} onChange={(event) => setActiveVoter(event.target.value)}>
          {voters.map((voter) => <option key={voter}>{voter}</option>)}
        </select>
      </label>

      <ol>
        {rankedFeatures.map((feature) => {
          const average = averageScore(feature.votes);
          return (
            <li key={feature.id}>
              <strong>{feature.title}</strong>{" "}
              <ScoreInput
                value={feature.votes[activeVoter] ?? 0}
                onChange={(score) => updateVote(feature.id, score)}
              />
              <span> Average: {average.toFixed(1)} ({Object.keys(feature.votes).length} votes)</span>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
