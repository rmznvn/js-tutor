import { useState } from "react";

const initialPassengers = [
  { id: 1, name: "Ava", checkedBags: 1, overweight: false },
  { id: 2, name: "Noah", checkedBags: 0, overweight: false },
];

function calculateFee(passenger) {
  const bagFee = passenger.checkedBags * 25;
  const overweightFee = passenger.overweight && passenger.checkedBags > 0 ? 40 : 0;
  return bagFee + overweightFee;
}

export default function App() {
  const [passengers, setPassengers] = useState(initialPassengers);

  function updatePassenger(passengerId, patch) {
    setPassengers((currentPassengers) =>
      currentPassengers.map((passenger) =>
        passenger.id === passengerId ? { ...passenger, ...patch } : passenger,
      ),
    );
  }

  const passengerSummaries = passengers.map((passenger) => ({
    ...passenger,
    fee: calculateFee(passenger),
  }));
  const totalFee = passengerSummaries.reduce((sum, passenger) => sum + passenger.fee, 0);

  return (
    <main>
      <h1>Baggage form</h1>
      {passengerSummaries.map((passenger) => (
        <fieldset key={passenger.id}>
          <legend>{passenger.name}</legend>
          <label>
            Checked bags
            <select value={passenger.checkedBags}
              onChange={(event) => updatePassenger(passenger.id, {
                checkedBags: Number(event.target.value),
                overweight: Number(event.target.value) === 0 ? false : passenger.overweight,
              })}>
              <option value={0}>0</option>
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
            </select>
          </label>
          <label>
            <input type="checkbox" checked={passenger.overweight}
              disabled={passenger.checkedBags === 0}
              onChange={(event) => updatePassenger(passenger.id, {
                overweight: event.target.checked,
              })} />
            At least one bag is overweight
          </label>
          <p>Fee: €{passenger.fee}</p>
        </fieldset>
      ))}
      <p><strong>Total baggage fee: €{totalFee}</strong></p>
    </main>
  );
}
