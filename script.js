let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let gameMode = ""; // computer or player

const cells = document.getElementsByClassName("cell");
const statusText = document.getElementById("status");
const menu = document.getElementById("menu");
const game = document.getElementById("game");

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function startGame(mode) {
  gameMode = mode;
  menu.classList.add("hidden");
  game.classList.remove("hidden");
  resetGame();
}

function handleClick(index) {
  if (board[index] !== "" || gameOver) return;

  makeMove(index, currentPlayer);

  if (gameMode === "computer" && !gameOver) {
    setTimeout(computerMove, 500);
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].innerText = player;

  if (checkWinner(player)) {
    statusText.innerText = `Player ${player} Wins!`;
    gameOver = true;
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "It's a Draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer} Turn`;
}

function computerMove() {
  let emptyCells = [];

  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      emptyCells.push(i);
    }
  }

  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, "O");
}

function checkWinner(player) {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    if (
      board[a] === player &&
      board[b] === player &&
      board[c] === player
    ) {
      return true;
    }
  }
  return false;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusText.innerText = "Player X Turn";

  for (let cell of cells) {
    cell.innerText = "";
  }
}

function goBack() {
  game.classList.add("hidden");
  menu.classList.remove("hidden");
}
