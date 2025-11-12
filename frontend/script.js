const board = document.getElementById("board");
const info = document.getElementById("info");
const size = 4;
let tiles = [];
let empty = { row: 3, col: 3 };

let timer = null;
let seconds = 0;
let started = false;

// ------------------- Khởi tạo -------------------
function initBoard() {
  tiles = [];
  for (let i = 1; i < size * size; i++) tiles.push(i);
  tiles.push(""); // ô trống
  empty = { row: 3, col: 3 };
  shuffle(100);
  renderBoard();

  // Reset timer
  clearInterval(timer);
  seconds = 0;
  started = false;
  info.textContent = "Use W A S D to move";

  document.getElementById("newGameBtn").addEventListener("click", initBoard);
}

// ------------------- Shuffle -------------------
function shuffle(times) {
  for (let i = 0; i < times; i++) {
    const valid = getValidMoves(empty.row, empty.col);
    const moveIndex = valid[Math.floor(Math.random() * valid.length)];
    swap(empty.row, empty.col, moveIndex.row, moveIndex.col);
    empty = { row: moveIndex.row, col: moveIndex.col };
  }
}

// ------------------- Render -------------------
function renderBoard() {
  board.innerHTML = "";
  tiles.forEach((val, i) => {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    if (val === "") {
      tile.classList.add("empty");
    } else {
      tile.textContent = val;
      tile.dataset.value = val;
    }
    board.appendChild(tile);
  });
}

// ------------------- Helpers -------------------
function getIndex(row, col) {
  return row * size + col;
}

function swap(r1, c1, r2, c2) {
  const i1 = getIndex(r1, c1);
  const i2 = getIndex(r2, c2);
  [tiles[i1], tiles[i2]] = [tiles[i2], tiles[i1]];
}

function getValidMoves(row, col) {
  const moves = [];
  if (row > 0) moves.push({ row: row - 1, col });
  if (row < size - 1) moves.push({ row: row + 1, col });
  if (col > 0) moves.push({ row, col: col - 1 });
  if (col < size - 1) moves.push({ row, col: col + 1 });
  return moves;
}

// ------------------- Di chuyển bằng phím -------------------
function move(dir) {
  if (!started) startTimer();
  const { row, col } = empty;
  let newRow = row, newCol = col;

  if (dir === "w" && row > 0) newRow--;       // W = up
  else if (dir === "s" && row < size - 1) newRow++; // S = down
  else if (dir === "a" && col > 0) newCol--;  // A = left
  else if (dir === "d" && col < size - 1) newCol++; // D = right

  if (newRow !== row || newCol !== col) {
    swap(row, col, newRow, newCol);
    empty = { row: newRow, col: newCol };
    renderBoard();
    checkWin();
  }
}

// ------------------- Check thắng -------------------
function checkWin() {
  for (let i = 0; i < tiles.length - 1; i++) {
    if (tiles[i] !== i + 1) return false;
  }
  clearInterval(timer);
  info.textContent = `🎉 YOU WIN! Time: ${formatTime(seconds)}`;
  return true;
}

// ------------------- Timer -------------------
function startTimer() {
  started = true;
  timer = setInterval(() => {
    seconds++;
    info.textContent = `⏱ Time: ${formatTime(seconds)}`;
  }, 1000);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// ------------------- Event listener -------------------
document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (["w", "a", "s", "d"].includes(key)) move(key);
});

// ------------------- Nút New Game -------------------
const newBtn = document.createElement("button");
newBtn.id = "newGameBtn";
newBtn.textContent = "🔁 New Game";
newBtn.style.marginTop = "15px";
newBtn.style.padding = "8px 16px";
newBtn.style.borderRadius = "10px";
newBtn.style.border = "none";
newBtn.style.background = "#4f46e5";
newBtn.style.color = "white";
newBtn.style.cursor = "pointer";
document.body.appendChild(newBtn);

// ------------------- Khởi tạo -------------------
initBoard();
