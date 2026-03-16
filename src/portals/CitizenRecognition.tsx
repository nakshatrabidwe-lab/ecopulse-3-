import React, { useState } from "react";

interface Citizen {
  name: string;
  points: number;
  activities: number;
}

const citizens: Citizen[] = [
  { name: "Rahul Sharma", points: 320, activities: 12 },
  { name: "Priya Patil", points: 280, activities: 10 },
  { name: "Amit Verma", points: 250, activities: 9 }
];

export default function CitizenRecognition() {
  const [winner, setWinner] = useState<string>("");

  const selectWinner = (name: string) => {
    setWinner(name);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Citizen Recognition System</h2>

      <table className="border w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Points</th>
            <th>Activities</th>
            <th>Select Winner</th>
          </tr>
        </thead>

        <tbody>
          {citizens.map((c, index) => (
            <tr key={index}>
              <td>{c.name}</td>
              <td>{c.points}</td>
              <td>{c.activities}</td>
              <td>
                <button
                  onClick={() => selectWinner(c.name)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Select
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {winner && (
        <div className="mt-6">
          <h3 className="text-xl font-semibold">
            EcoHero of the Month: {winner}
          </h3>

          <button className="bg-blue-500 text-white px-4 py-2 mt-2 rounded">
            Generate Certificate
          </button>
        </div>
      )}
    </div>
  );
}

