import React, { useState } from "react";
import PuzzleBoard from "./components/PuzzleBoard";

export default function App() {
  const [key, setKey] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 tracking-wide">
        Sliding Puzzle
      </h1>

      <PuzzleBoard key={key} />

      <button
        onClick={() => setKey(prev => prev + 1)}
        className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-700 transition-all"
      >
        🔁 New Game
      </button>
    </div>
  );
}
