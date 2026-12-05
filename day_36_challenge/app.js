const inputElement = document.querySelector("input");
const counterElement = document.querySelector("#counter");


// inputElement.addEventListener("input", function(event) {
//     const counter = event.target.value.length
//     counterElement.textContent = counter;


//     if (counter >= 50) {
//         inputElement.style.color = "rgb(255, 168,30)";
//         counterElement.style.color = "rgb(255, 168,30)";
//     } else {
//         inputElement.style.color = "rgb(0,0,0)"
//         counterElement.style.color = "rgb(0,0,0)"
//     }
// })
//we can use className and classList


inputElement.addEventListener("input", function(event) {
    const counter = event.target.value.length
    counterElement.textContent = counter;


    if (counter >= 50) {
        inputElement.classList.add("warning");
        counterElement.classList.add("warning");
    } else {
        inputElement.classList.remove("warning");
        counterElement.classList.remove("warning");
    }
})