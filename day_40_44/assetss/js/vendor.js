const gameMenuElement = document.querySelector("#game-menu-container");
const player1 = {
    id: 1, 
    name: "PLAYER NAME",
    tag: "Player 1", 
    sign: "X"
}

const player2 = {
    id: 1, 
    name: "PLAYER NAME",
    tag: "Player 2", 
    sign: "O"
}
const players = [player1, player2];

function createGameMenu() {
    const olElement = document.createElement("ol");

    for (const player of players) {
        const playerElement = document.createElement("li");

        for (const propertyName in player) {
            if (propertyName === "id") {
                playerElement.id = propertyName;
            }

            if (propertyName === "tag") {
                const playerH2 = document.createElement("h2");
                playerH2.textContent = player[propertyName];
                playerElement.append(playerH2);
            }

            if (propertyName === "name") {
                const playerParagraph = document.createElement("p");
                playerParagraph.textContent = player[propertyName];
                playerElement.append(playerParagraph);
            }

            if (propertyName === "sign") {
                const playerSign = document.createElement("p");
                playerSign.textContent = player[propertyName];
                playerSign.classList.add("player-icon");
                playerElement.append(playerSign); 

                const playerEditButton = document.createElement("button");
                playerEditButton.textContent = "Edit";
                playerEditButton.classList.add("btn", "btn-alt");
                playerElement.append(playerEditButton);
            }
        }
        olElement.append(playerElement);
    }
    gameMenuElement.append(olElement);
}

function renderGameMenu() {
    gameMenuElement.innerHTML = "";
    createGameMenu();
}