function greeting(prefixTemplate = "hello", name = "user") {
    console.log(`${prefixTemplate} ${name}!`);
}

greeting("mehdi");
greeting();

// add rest parameters
function sumUp(...numbers) {
    return numbers.reduce((x,y) => x+y)
}

console.log(sumUp(1,2,3,4,5));


// describe spread operator
console.log("example below describe how use spread operator");
const inputValues = [3,2, 7, 12, 3, 5];
console.log(sumUp(...inputValues));
