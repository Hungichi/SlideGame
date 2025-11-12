import React from "react";

export default function HistoryList({ history }) {
  if (!history.length) return null;
  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-indigo-500 mb-2">📜 Lịch sử lượt chơi</h2>
      <table className="w-full max-w-md mx-auto border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-1">#</th>
            <th className="border p-1">Bước đi</th>
            <th className="border p-1">Thời gian</th>
            <th className="border p-1">Ngày giờ</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td className="border p-1">{item.id}</td>
              <td className="border p-1">{item.steps}</td>
              <td className="border p-1">{item.time}s</td>
              <td className="border p-1">{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
