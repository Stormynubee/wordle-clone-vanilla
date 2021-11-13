const WORDS = ["APPLE", "GRAPE", "HOUSE", "PLANT", "CLOCK"];
let secretWord = WORDS[Math.floor(Math.random() * WORDS.length)];
let guesses = [""];
let activeRow = 0;

function initBoard() {
    const board = document.getElementById('board');
    for (let i = 0; i < 30; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.id = 'cell-' + i;
        board.appendChild(cell);
    }
}
window.onload = initBoard;