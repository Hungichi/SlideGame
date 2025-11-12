import React, { useEffect, useState } from "react";

const initialTiles = [1, 2, 3, 4, 5, 6, 7, 8, null];

export default function GameBoard({ isStarted, setIsStarted, moves, setMoves, onWin, isWin }) {
  const [tiles, setTiles] = useState(initialTiles);

  // Trộn ô khi bấm "Bắt đầu"
  const startGame = () => {
    if (isStarted) {
      setIsStarted(false);
      setTiles(initialTiles);
      setMoves(0);
      return;
    }
    const shuffled = [...tiles];
    for (let i = 0; i < 100; i++) {
      const randIdx = Math.floor(Math.random() * 9);
      const emptyIdx = shuffled.indexOf(null);
      [shuffled[randIdx], shuffled[emptyIdx]] = [shuffled[emptyIdx], shuffled[randIdx]];
    }
    setTiles(shuffled);
    setMoves(0);
    setIsStarted(true);
  };

  // Di chuyển ô theo phím
  const handleKey = (e) => {
    if (!isStarted) return;
    const empty = tiles.indexOf(null);
    const row = Math.floor(empty / 3);
    const col = empty % 3;
    const newTiles = [...tiles];
    let swap = -1;

    switch (e.key.toLowerCase()) {
      case "w": if (row < 2) swap = empty + 3; break;
      case "s": if (row > 0) swap = empty - 3; break;
      case "a": if (col < 2) swap = empty + 1; break;
      case "d": if (col > 0) swap = empty - 1; break;
      default: return;
    }

    if (swap !== -1) {
      [newTiles[empty], newTiles[swap]] = [newTiles[swap], newTiles[empty]];
      setTiles(newTiles);
      setMoves(moves + 1);
      if (JSON.stringify(newTiles) === JSON.stringify(initialTiles)) onWin();
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <div>
      <button
        onClick={startGame}
        className={`px-4 py-2 text-white rounded-lg ${isStarted ? "bg-red-500" : "bg-green-500"}`}
      >
        {isStarted ? "Kết thúc" : "Bắt đầu"}
      </button>

      <div className="grid grid-cols-3 gap-2 w-48 mx-auto mt-4">
        {tiles.map((num, idx) => (
          <div key={idx} className={`h-16 flex items-center justify-center rounded-md text-xl font-bold 
            ${num ? "bg-blue-100 text-blue-500" : "bg-gray-300"}`}>
            {num}
          </div>
        ))}
      </div>

      <p className="mt-3 text-gray-700">Moves: {moves}</p>
      {isWin && <p className="text-green-600 font-bold mt-2">🎉 YOU WIN!</p>}
      <p className="text-sm text-gray-500 mt-3">Phím di chuyển: W A S D</p>
    </div>
  );
}
