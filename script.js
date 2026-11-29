const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function playTurn(index) {
    if (!gameActive || board[index]) {
        return;
    }

    board[index] = currentPlayer;
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer === "X" ? "x" : "o");
    cell.disabled = true;

    const winningLine = getWinningLine();

    if (winningLine) {
        gameActive = false;
        statusText.textContent =
            currentPlayer === "X" ? "Хрестики перемогли!" : "Нулики перемогли!";
        winningLine.forEach((position) => cells[position].classList.add("winner"));
        disableEmptyCells();
        return;
    }

    if (board.every(Boolean)) {
        gameActive = false;
        statusText.textContent = "Нічия!";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent =
        currentPlayer === "X" ? "Хід хрестика" : "Хід нулика";
}

function getWinningLine() {
    return winningLines.find(([a, b, c]) =>
        board[a] && board[a] === board[b] && board[a] === board[c]
    );
}

function disableEmptyCells() {
    cells.forEach((cell, index) => {
        if (!board[index]) {
            cell.disabled = true;
        }
    });
}

function restartGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Хід хрестика";

    cells.forEach((cell) => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("x", "o", "winner");
    });
}

cells.forEach((cell) => {
    cell.addEventListener("click", () => playTurn(Number(cell.dataset.index)));
});

restartButton.addEventListener("click", restartGame);
