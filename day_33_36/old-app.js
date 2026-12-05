// document.body.children[1].children[0].textContent = "Hello World!";
// document.body.children[1].children[0].href = "https://www.google.com";

// console.log(document);
// console.dir(document);

let anchorElement = document.getElementById("external-link");
anchorElement.textContent = "btoa1";
anchorElement.href = "https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/btoa";

anchorElement = document.querySelector("#external-link");
anchorElement.textContent = "btoa2";
anchorElement.href = "https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/btoa"; 

anchorElement = document.querySelector("p a");
anchorElement.textContent = "btoa3";
anchorElement.href = "https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/btoa"; 


let newAnchorElement = document.createElement("a");
newAnchorElement.textContent = "btoa4";
newAnchorElement.href = "https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/btoa";

let firstParagraph = document.querySelector("p");
firstParagraph.append(newAnchorElement);

let firstH1Element = document.getElementById("first-title");
// firstH1Element.remove();

// for super old browser like IE use code below it
// firstH1Element.parentElement.removeChild(firstH1Element);
firstH1Element.parentElement.append(firstH1Element);

console.log(firstParagraph.innerHTML);
console.log(firstParagraph.textContent);
firstParagraph.innerHTML = "This is a <strong>important!</strong>";