let today = new Date();
console.log(today);


// Operators:

var a = 10;
var b = 29;

console.log(a + b);
console.log(a - b);
console.log(a/b);
console.log(a % b);
console.log(a * b);
console.log(a**b);


// Increment Operators:

console.log(a); //10
// pre-increment
console.log(++a); //11
// post-incremant
console.log(a++) // 11
console.log(a)  // 12


// Decrement Operators:
console.log(a);
// pre-decrement 
console.log(--a);
// post-decrement 
console.log(a--);
console.log(a);

// Assignment Operators: =, +=, -=, *=, /=
 var c = 78;
 var d = 89;
 var e = c+=d;
 console.log(e);

//  Comparison Operators:==, ===, !=, !==, >, <, >=, <=

console.log(a>b); // greater than
console.log(a<b); // less than
console.log(a==b); // loose equal
console.log(a!=b); // strict equal
console.log(a!==b);
console.log(a>=b); // greater than or equal
console.log(a<=b); // less than or equal

// Logical operators: &&, ||, ! performs logical operations

// AND (&&) it compares 2 conditions if both conditions are true the result is true
console.log((2<4) && (4>2));
console.log((2<=0) && (2>=0));


// OR (||) if any one condition is true then the result will be true
console.log((2>10) || (2<10));
console.log((2>10) || (2>18));

// NOT (!) : ! converts true → false and false → true.
console.log((2>10));
console.log(!(2<10));


// Bitwise Operators:=



// Ternary Operator;=

let age = 10;

let result = age >= 18 ? "Adult":"Minor";
console.log(result);

// Template Literals
// A way to create strings using **backticks ()** that allows variables and expressions to be embedded directly using ${}`.

let name = "Adithya"
let age1 = 23;
let role = "Associate Software Engineer"

console.log(`My name is ${name} and i'm ${age1} years old and i'm working as ${role} in NYB Infotech`);