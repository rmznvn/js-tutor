# Greenhouse sensor simulator

## Conditions

Strong junior+ → early middle · 35–50 min

**Topics:** New: useEffect with dependencies and cleanup (introduced today). Supporting: functional state updates, key reset, conditional rendering, derived state.

Build a sensor monitor with North (21°C, +0.1 per sample) and South (25°C, -0.1 per sample). Every second simulate one new sample. A Pause button stops sampling, Resume continues; switching sensor starts a fresh monitor. Hide/Show removes and remounts the panel. Keep sample count and running status local. Derive the temperature; do not fetch actual sensor data.

**Edge cases:** Pause must preserve count; resume must not create duplicate intervals; switching or hiding must clean up the previous timer and reset local state on remount.

## New concept primer

useEffect(setup, [dependency]) synchronizes a committed component with an external system such as a browser timer. For example, setup can call setInterval and return () => clearInterval(id). React runs cleanup before the next setup when dependencies change and when the component unmounts. Development Strict Mode may perform an extra setup-cleanup cycle, so cleanup must undo setup. Use a functional setter inside the interval to avoid capturing an old count.

## How to reason — interviewer questions

Why should the timer not start in render? What should the effect depend on? When does cleanup run? Why does incrementing from the previous count avoid a stale closure? How does key affect sensor identity?

## Example first-person candidate answers

> I put the interval in an effect because render must stay pure and can occur more than once. The effect reads running, so running is the dependency. Its cleanup clears that specific interval on pause, unmount or a dependency change. I use setSamples(current => current + 1), which does not read a stale samples variable. I key the panel by sensor ID because a different sensor needs fresh local state. I would check pause, resume, hide and switching rather than just counting the first tick.

## Walkthrough, mistakes and manual checks

1. Put selection and visibility in App. 2. Give the keyed panel count and running state. 3. Start an interval after commit when running. 4. Return a cleanup function. 5. Derive the reading. Avoid setInterval in render, forgetting cleanup, or adding samples as a dependency unnecessarily. Checks: wait for samples, pause and wait, resume and confirm single increments, switch to South then hide/show and check a fresh count.

**Alternative:** Keep one panel mounted and use an explicit reset event to change selection and reset count. It can preserve other local UI fields, but requires coordinating reset logic and timer dependencies. A key reset is natural when the whole sensor session should restart.

## Full working code

### src/App.jsx

```jsx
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
```
