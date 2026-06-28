var varVariable = "I am a var variable";
let letVariable = "I am a let variable";
const constVariable = "I am a const variable";

var varVariable = "I can be reassigned";
letVariable = "I can also be reassigned";


if(true) {
    var varVariable2 = "I can be redeclared";
}
let letVariable2 = "I cannot be redeclared";
const constVariable2 = "I cannot be redeclared";
console.log(varVariable);
console.log(letVariable);
console.log(constVariable);
console.log(varVariable2);
console.log(letVariable2);
console.log(constVariable2);


var name = "Satish";
var name = "Messi";

console.log(name); // Output: Messi

if (true) {
    var city = "Hyderabad";
}

console.log(city); // Output: Hyderabad

console.log(product);// Output: undefined

var product = "Laptop"; 

function greet() {
    var message = "Hello, World!";
}

console.log(message); // Output: ReferenceError: message is not defined