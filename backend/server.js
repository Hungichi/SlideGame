import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Lưu tạm lịch sử chơi trong RAM
let gameHistory = [];

// Lấy danh sách lịch sử
app.get("/api/history", (req, res) => {
  res.json(gameHistory);
});

// Lưu lượt chơi mới
app.post("/api/history", (req, res) => {
  const { steps, time } = req.body;
  const newEntry = {
    id: gameHistory.length + 1,
    steps,
    time,
    date: new Date().toLocaleString(),
  };
  gameHistory.push(newEntry);
  res.json({ message: "Saved", entry: newEntry });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
