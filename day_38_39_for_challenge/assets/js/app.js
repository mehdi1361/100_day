//start javascript calculator
calculateSumButton.addEventListener("click", function () {
    const inputValue = calculateSumInput.value;

    if (!inputValue) {
        calculateSumResult.textContent = "invalid number";
        calculateSumResult.classList.remove('result');
        calculateSumResult.classList.add("warning");
    } else {
        calculateSumResult.classList.remove("warning");
        let result = 0;
        for (let i = 0; i <= parseInt(inputValue); i++) {
            result += i;

        }
        calculateSumResult.textContent = result;
        calculateSumResult.classList.add('result');
    }
});
calculateSumInput.addEventListener("click", function () {
    calculateSumResult.classList.remove("warning", "result");
})
//end javascript calculator
//start javascript highlight links
highlightButton.addEventListener("click", function () {
    for (const item of linkElements) {
        item.classList.add("highlights");
    }
});
//end javascript highlight links
//start javascript user information
userDataButton.addEventListener("click", function () {
    userDataSection.innerHTML = "";
    let unOrderList = document.createElement("ul");

    // for (const propertyName in userData) {
    //     console.log(propertyName);
    // }
    for (const [key, value] of Object.entries(userData)) {
        const liElement = document.createElement("li");
        liElement.textContent = `${key.toUpperCase()}: ${value}`;
        unOrderList.append(liElement);
    }
    userDataSection.append(unOrderList);
});


diceButtonNumberElement.addEventListener("click", function () {
    diceResultElement.innerHTML = "";
    let inputValue = diceSelectionNumberElement.value;
    if (!inputValue || parseInt(inputValue) > 6 || parseInt(inputValue) < 1) {
        alert("enter valid number");
        return;
    }

    let countTry = 0;
    const ulElement = document.createElement("ul");
    while (true) {
        const randomNumber = Math.floor(Math.random() * 6) + 1;
        const liElement = document.createElement("li");
        countTry++;
        liElement.textContent = `Roll ${countTry}: ${randomNumber}`;
        ulElement.append(liElement);

        if (parseInt(inputValue) === randomNumber) {
            diceResultElement.append(ulElement);
            const paragraph = document.createElement("p")

            const countSpan = document.createElement("span");
            countSpan.classList.add("highlight");
            countSpan.textContent = countTry;

            const inputSpan = document.createElement("span");
            inputSpan.classList.add("highlight");
            inputSpan.textContent = inputValue;
            paragraph.append(
                "It took you ",
                countSpan,
                " rolls to roll a ",
                inputSpan
            );

            diceResultElement.append(paragraph);

            return;
        }
    }
});