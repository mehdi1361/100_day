let paragraphElement = document.querySelector("p");
paragraphElement.addEventListener('click', function() {
    paragraphElement.textContent = "clicked!";
    console.log("paragraph clicked!");
})

let inputElement = document.querySelector("input");
inputElement.addEventListener("input", function(event) {
    let enteredElement = event.target.value;;
    paragraphElement.textContent = enteredElement;
    console.log(enteredElement);
    console.log(event);
});