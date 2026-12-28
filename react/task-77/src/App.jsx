import { useEffect, useState } from "react";

const sensors = [
  { id: "north", label: "North greenhouse", initial: 21, step: 0.1 },
  { id: "south", label: "South greenhouse", initial: 25, step: -0.1 },
];

function SensorPanel({ sensor }) {
  // A keyed panel owns its own sample count and pause state.
  const [samples, setSamples] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;

    // Set up the interval after the component commits, not during render.
    const timerId = setInterval(() => {
      // Read the latest count without capturing a stale render's value.
      setSamples(current => current + 1);
    }, 1000);

    // Cleanup runs before a changed effect is set up and on unmount.
    return () => clearInterval(timerId);
  }, [running]);

  // The simulation is derived from the count. Rendering has no side effects.
  const temperature = sensor.initial + sensor.step * samples;

  return (
    <section>
      <h2>{sensor.label}</h2>
      <p>Temperature: {temperature.toFixed(1)} °C</p>
      <p>Samples: {samples}</p>
      <button onClick={() => setRunning(current => !current)}>
        {running ? "Pause" : "Resume"}
      </button>
    </section>
  );
}

export default function App() {
  const [sensorId, setSensorId] = useState("north");
  const [visible, setVisible] = useState(true);
  const sensor = sensors.find(item => item.id === sensorId);

  return (
    <main>
      <h1>Greenhouse sensor simulator</h1>
      <label>
        Sensor{" "}
        <select value={sensorId} onChange={event => setSensorId(event.target.value)}>
          {sensors.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </label>
      <button onClick={() => setVisible(current => !current)}>
        {visible ? "Hide monitor" : "Show monitor"}
      </button>
      {/* A new sensor has a new identity: reset local state and clean up its old timer. */}
      {visible && <SensorPanel key={sensor.id} sensor={sensor} />}
    </main>
  );
}
