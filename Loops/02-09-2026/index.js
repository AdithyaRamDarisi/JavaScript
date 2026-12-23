// Bitwise Opeartors:=
// Bitwise operators perform operations on numbers bit by bit (binary level).

console.log(2&5);

// 5 % 2 = 2 = 1
// 2 % 2 = 1 = 0
// 1 % 2 = 1 = 1

// 2 % 2 = 1 = 0
// 1 % 2 = 0 = 1

// Conditional Statments:Conditional statements allow JavaScript to make decisions and execute code 
// based on conditions.

// 1.if
 
let age = 12;
if(age>= 18) {
    console.log("You are Eligible to drive a car")
}

function checkEligibility(age) {
    if(age>=18) {
        console.log("Eligible");
    } else {
        console.log("Not Eligible")
    }
}
let age1 = 16
checkEligibility(age1)
// 2.if-else

    // else {
        console.log("You are not eligible to drive a car");
    // }
// 3.else-if
let marks = 60;
if(marks>=90){
    console.log("pass")
} else if(marks>=80) {
       console.log("Good");
} else if(marks>=75) {
    console.log(" Average");
} else {
    console.log("Fail");
}
// 4.switch

let day = 3
switch(day) {
    case 1:
        console.log("Monday");
        break;
        
        case 2:
            console.log("Tuesday");
            break;

            case 3:
                console.log("Wednesday");

            default :
            console.log("Invalid Day");
}

if(true){
    console.log("Truthy Value");
} else {
    console.log("Falsy Value")
}


// Truthy and Falsy Values in JavaScript

// Truthy values are values that JavaScript treats as true in a condition, 
// while falsy values are treated as false.

// Boolean(1)        // true
// Boolean("Hello")  // true
// Boolean([])       // true

// Boolean(0)        // false
// Boolean("")       // false
// Boolean(null)     // false
// Boolean(undefined) // false

//Loops:Loops are used to execute the same block of code repeatedly until a specified condition becomes false.

// For-Loop:used to repeatedly execute a block of code while a specified condition is true.
for( let i=1; i<=5;i++) {
    console.log(i);
}

let a = [0,1,2,4,8,9,78];
for(let i=0; i<a.length; i++){
    console.log(a[i]);
}

// for loop with Array 
// let fruits = ["Mango","Apple","Grapes","PineApple","Orange"]
// for(let i=0; i<fruits.length;i++) {
    // console.log(fruits[i]);
// }
let day1 = 3;
day1 === 2 ? console.log("Day 2") : day1 === 1 ? console.log("Day 1"):console.log("Day 3");

// While Loop:= never stops iterating as long as condition becomes true

// let i = 1;
// while(i<=5) {
//     console.log("Hello");
//     i++;
// }

// Do-While loop:= Do-While executes atleast once before checking the condition
let count = 1;
do{
    console.log("Hello")
    count++;
} while(count<=5);


// For of loop: for of is used fo get the values inside an arrays.

let fruits = ["Apple", "Mango", "Banana"];

for (let fruit of fruits) {
    console.log(fruit);
}


// for in loop : for in is used to get index values in array and keys in objects.
 let person = {
    name:"Adithya",
    age:23,
    salary:50000,
    place:"Ongole"
 }
 for(let key in person) {
    console.log(key,person[key]);
 }

//  Infinite Loop:
let mango = 1;

while (mango <= 5) {
    console.log(mango);
    mango++;
}
