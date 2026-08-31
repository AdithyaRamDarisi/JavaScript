// BigInt

let bigNumber = 123456789012345678901234567890n;

console.log(bigNumber, typeof bigNumber);
// 123456789012345678901234567890n bigint


// Symbol

let a = Symbol("id");
let b = Symbol("id");

console.log(a === b);
// false


// Object

let person = {
    name: "Adithya",
    age: 23
};

console.log(person, typeof person);


// Array

let fruits = ["Apple", "Mango", "Banana"];

console.log(fruits, typeof fruits);


// Function

function greet() {
    return("Hello")
}
console.log(greet)


// Objects:
let person1 = {
    name: "Adithya",
    age: 24,
    place:"Ongole",
    Role:"Associate Software Engineer",
    DOB:`19-08-2003`
};

console.log(person1);


// Arrays:
var a1 = [1,3,66,77,"Hello Adithya,Good Morning"]
console.log(a1,person1)



// Functions:=
function Hello(){
    console.log("Hi Adithya")
}
Hello();

function salary(name,days){
    var perDay = 2000;
    console.log(name,`Monthly Salary is`,perDay*days)
    console.log("Execution Completed")
    return perDay*days
}
salary("naresh",20)
salary("Adithya",27)
salary(`ram`,30)

console.log(`all employees salaries are calculated`);