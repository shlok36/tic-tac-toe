const cells = document.querySelectorAll('.cell');
let currentPlayer = 'X';
let gameActive = true;
const statusDisplay = document.getElementById('status');
const winnerPopup = document.getElementById('winner-popup');
const winnerMessage = document.getElementById('winner-message');

function handleCellClick(event) {
    const cell = event.target;
    const cellIndex = parseInt(cell.id.substring(4));

    if (cell.textContent !== '' || !gameActive) return;

    cell.textContent = currentPlayer;
    if (checkWin() || checkDraw()) {
        gameActive = false;
        return;
    }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `${currentPlayer}'s turn`;
}

function checkWin() {
    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for (let condition of winningConditions) {
        let [a, b, c] = condition;
        if (cells[a].textContent && cells[a].textContent === cells[b].textContent && cells[a].textContent === cells[c].textContent) {
            cells[a].style.backgroundColor = 'green';
            cells[b].style.backgroundColor = 'green';
            cells[c].style.backgroundColor = 'green';
            winnerMessage.textContent = `${currentPlayer} wins!`;
            winnerPopup.style.display = 'flex';
            return true;
        }
    }
    return false;
}

function checkDraw() {
    for (let cell of cells) {
        if (cell.textContent === '') {
            return false;
        }
    }
    statusDisplay.textContent = "It's a draw!";
    return true;
}

function resetGame() {
    currentPlayer = 'X';
    gameActive = true;
    statusDisplay.textContent = `${currentPlayer}'s turn`;
    winnerPopup.style.display = 'none';
    cells.forEach(cell => {
        cell.textContent = '';
        cell.style.backgroundColor = '#666';
    });
}

function restartGame() {
    currentPlayer = 'X';
    gameActive = true;
    statusDisplay.textContent = `${currentPlayer}'s turn`;
    winnerPopup.style.display = 'none';
    cells.forEach(cell => {
        cell.textContent = '';
        cell.style.backgroundColor = '#666';
    });
}
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});
