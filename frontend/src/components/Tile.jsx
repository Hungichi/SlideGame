import React from "react";
import { motion } from "framer-motion";

export default function Tile({ num, onClick }) {
  if (num === 0) return <div className="rounded-2xl bg-transparent" />;

  const colorPalette = [
    "from-pink-400 to-rose-500",
    "from-blue-400 to-indigo-500",
    "from-green-400 to-emerald-500",
    "from-yellow-400 to-amber-500",
    "from-purple-400 to-fuchsia-500",
    "from-cyan-400 to-teal-500",
    "from-orange-400 to-red-500",
  ];
  const color = colorPalette[num % colorPalette.length];

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      layout
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={`cursor-pointer select-none flex items-center justify-center rounded-2xl text-white font-bold text-2xl shadow-md bg-gradient-to-br ${color}`}
    >
      {num}
    </motion.div>
  );
}
