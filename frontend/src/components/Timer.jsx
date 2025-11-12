import React, { useEffect } from "react";

export default function Timer({ isStarted, time, setTime }) {
  useEffect(() => {
    let interval;
    if (isStarted) {
      interval = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStarted]);

  const formatTime = (t) => {
    const m = Math.floor(t / 60).toString().padStart(2, "0");
    const s = (t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="text-xl font-semibold text-gray-700">
      ⏱️ Time: {formatTime(time)}
    </div>
  );
}
