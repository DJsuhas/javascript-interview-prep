// ==========================================
// 1) What is the difference between var, let, and const?
// ==========================================

var a = 10;     // function scoped, can be redeclared
let b = 20;     // block scoped, cannot be redeclared
const c = 30;   // block scoped, cannot be reassigned

console.log("var:", a);
console.log("let:", b);
console.log("const:", c);


// ==========================================
// 2) What is hoisting in JavaScript?
// ==========================================

// Hoisting moves declarations to the top of scope

console.log(x); // undefined (hoisted)
var x = 5;


// ==========================================
// 3) Difference between == and ===
// ==========================================

console.log(5 == "5");   // true (only value check)
console.log(5 === "5");  // false (value + type check)


// ==========================================
// 4) What is a closure?
// ==========================================

function outer() {
    let count = 0;
    return function inner() {
        count++;
        console.log("Closure count:", count);
    }
}

const counter = outer();
counter();
counter();


// ==========================================
// 5) What is the difference between null and undefined?
// ==========================================

let u;
let n = null;

console.log("undefined:", u);
console.log("null:", n);


// ==========================================
// 6) What is a Promise?
// ==========================================

let promise = new Promise((resolve, reject) => {
    resolve("Promise resolved successfully!");
});

promise.then(result => console.log(result));


// ==========================================
// 7) What is async/await?
// ==========================================

async function fetchData() {
    return "Data received";
}

fetchData().then(data => console.log(data));


// ==========================================
// 8) What is map() method?
// ==========================================

let numbers = [1, 2, 3];
let doubled = numbers.map(num => num * 2);

console.log("Mapped Array:", doubled);


// ==========================================
// 9) What is the difference between call(), apply(), and bind()?
// ==========================================

function greet(city) {
    console.log(this.name + " from " + city);
}

let person = { name: "Suhas" };

greet.call(person, "Bangalore");  // immediate, comma separated
greet.apply(person, ["Delhi"]);   // immediate, array
let boundFunc = greet.bind(person, "Mumbai"); // returns new function
boundFunc();


// ==========================================
// 10) What is the Event Loop? (Simple Demo)
// ==========================================

console.log("Start");

setTimeout(() => {
    console.log("Inside setTimeout");
}, 0);

console.log("End");

// Output order:
// Start
// End
// Inside setTimeout
// (Because of Event Loop)
