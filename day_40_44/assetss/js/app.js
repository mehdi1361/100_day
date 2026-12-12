const player1 = {
    id: 1, 
    tag: "Player 1", 
    name: "PLAYER NAME",
    sign: "X"
}

const player2 = {
    id: 2, 
    tag: "Player 2", 
    name: "PLAYER NAME",
    sign: "O"
}

const players = [player1, player2];
let editPlayer = null;
let currentPlayer = null;

renderGameMenu();