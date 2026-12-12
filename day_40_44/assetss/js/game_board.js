function isPLayerWon(player) {
    if ([0, 3, 6].every(x => gameLogic[x] === player.sign)) return true;
    if ([1, 4, 7].every(x => gameLogic[x] === player.sign)) return true;
    if ([2, 5, 8].every(x => gameLogic[x] === player.sign)) return true;
    if ([0, 1, 2].every(x => gameLogic[x] === player.sign)) return true;
    if ([3, 4, 5].every(x => gameLogic[x] === player.sign)) return true;
    if ([6, 7, 8].every(x => gameLogic[x] === player.sign)) return true;
    if ([0, 4, 8].every(x => gameLogic[x] === player.sign)) return true;
    if ([3, 4, 6].every(x => gameLogic[x] === player.sign)) return true;

    return false;
}

starGameButton.addEventListener("click", function () {
    if (players.filter(x => x.name === "PLAYER NAME").length > 0) {
        alert("please enter valid name for all player");
        return;
    }

    if (gameBoard !== null) {
        gameBoard.remove();
    }

    gameLogic = ["", "", "", "", "", "", "", "", ""];
    gameOver.classList.remove("active");
    gameBoard = document.createElement("ol");
    gameBoard.id = "game-board";

    for (let i = 0; i < 9; i++) {
        liElement = document.createElement("li");
        liElement.id = i;
        liElement.addEventListener("click", function (event) {
            event.target.textContent = currentPlayer.sign;
            gameLogic[i] = currentPlayer.sign;
            event.target.classList.add("disabled");
            if (isPLayerWon(currentPlayer)) {
                gameOver.classList.add("active");
                gameWinner.textContent = currentPlayer.name;
                currentPlayer = null;

                return;
            }
            currentPlayer = currentPlayer.id === player1.id ? player2 : player1;
            activePlayerElement.textContent = currentPlayer.name;
        })
        gameBoard.append(liElement);
    }
    currentPlayer = players[Math.floor(Math.random() * 2)];
    activePlayerElement.textContent = currentPlayer.name;

    gameActive.append(gameBoard);

});