function editPlayerModal(player) {
    editPlayer = player;
    modal.style.display = "block";
    backdrop.style.display = "block";
}

function createGameMenu() {
    const olElement = document.createElement("ol");

    for (const player of players) {
        const playerElement = document.createElement("li");

        for (const propertyName in player) {
            if (propertyName === "id") {
                playerElement.id = `player_${player[propertyName]}`;
            }

            if (propertyName === "tag") {
                const playerH2 = document.createElement("h2");
                playerH2.textContent = player[propertyName];
                playerElement.append(playerH2);
            }

            if (propertyName === "name") {
                const playerParagraph = document.createElement("p");
                playerParagraph.id = `player_name_${player.id}`;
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
                playerEditButton.addEventListener("click", function() {
                    editPlayerModal(player);
                });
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

cancelEditButton.addEventListener("click", function() {
    editPlayer = null;
    modal.style.display = "none";
    backdrop.style.display = "none";
    inputPlayerName.value = "";
})

formSubmitName.addEventListener("submit", function(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const enteredPlayerName = formData.get("playerName");
    player_name_tag = document.querySelector(`#player_name_${editPlayer.id}`);
    player_name_tag.textContent = enteredPlayerName;
    editPlayer.name = enteredPlayerName;
    modal.style.display = "none";
    backdrop.style.display = "none";
    inputPlayerName.value = "";
});
