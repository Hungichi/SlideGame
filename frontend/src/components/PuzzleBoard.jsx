import React, { useEffect, useState } from "react";
import Tile from "./Tile";

const BOARD_SIZE = 4; // 4x4 puzzle

export default function PuzzleBoard() {
  const [tiles, setTiles] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: BOARD_SIZE ** 2 }, (_, i) => i);
    setTiles(shuffle(arr));

    const handleKeyDown = (e) => {
      if (!["w", "a", "s", "d"].includes(e.key.toLowerCase())) return;
      moveEmpty(e.key.toLowerCase());
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const shuffle = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const swap = (i, j) => {
    const newTiles = [...tiles];
    [newTiles[i], newTiles[j]] = [newTiles[j], newTiles[i]];
    setTiles(newTiles);
  };

  const moveEmpty = (key) => {
    const emptyIndex = tiles.indexOf(0);
    const row = Math.floor(emptyIndex / BOARD_SIZE);
    const col = emptyIndex % BOARD_SIZE;

    let targetIndex = null;
    if (key === "w" && row < BOARD_SIZE - 1) targetIndex = emptyIndex + BOARD_SIZE; // move up
    if (key === "s" && row > 0) targetIndex = emptyIndex - BOARD_SIZE; // move down
    if (key === "a" && col < BOARD_SIZE - 1) targetIndex = emptyIndex + 1; // move left
    if (key === "d" && col > 0) targetIndex = emptyIndex - 1; // move right

    if (targetIndex !== null) swap(emptyIndex, targetIndex);
  };

  const moveTile = (index) => {
    const emptyIndex = tiles.indexOf(0);
    const validMoves = getValidMoves(emptyIndex);
    if (validMoves.includes(index)) swap(emptyIndex, index);
  };

  const getValidMoves = (index) => {
    const moves = [];
    const row = Math.floor(index / BOARD_SIZE);
    const col = index % BOARD_SIZE;

    if (row > 0) moves.push(index - BOARD_SIZE);
    if (row < BOARD_SIZE - 1) moves.push(index + BOARD_SIZE);
    if (col > 0) moves.push(index - 1);
    if (col < BOARD_SIZE - 1) moves.push(index + 1);
    return moves;
  };

  return (
    <div
      className="grid gap-2 bg-white p-4 rounded-2xl shadow-lg"
      style={{
        gridTemplateColumns: `repeat(${BOARD_SIZE}, 80px)`,
        gridTemplateRows: `repeat(${BOARD_SIZE}, 80px)`
      }}
    >
      {tiles.map((num, i) => (
        <Tile key={i} num={num} onClick={() => moveTile(i)} />
      ))}
    </div>
  );
}
