console.log("hello world");

const hobbies = ["Sports", "Cooking"];

console.log(hobbies);
hobbies.push("Reading");
console.log(hobbies);


console.log("example below describe how pointer worked in object");
const person = {
    name: "mehdi",
    age: 30,
    hobbies: ["Sports", "Cooking"]
};

console.log(`person age is ${person.age}`);

function getPersonAge(person) {
    person.age += 31;
    return person.age;
}
console.log(`person age is ${getPersonAge(person)}`);
console.log(`person age is ${person.age}`);