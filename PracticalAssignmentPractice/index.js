// Datatypes
let name = "Adithya";
let age = 23;
let isDeveloper = true;
let salary;
let value = null;
let id = Symbol("id");
let obj = {name:"Adithya",age:23};

console.log("DataTypes:")
console.log( name,typeof name);
console.log(age,typeof age);
console.log(isDeveloper,typeof isDeveloper);
console.log( salary,typeof salary);
console.log(value,typeof value);
console.log(id,typeof id);
console.log( obj,typeof obj)


// Operators:

let a = 10;
let b = 14;

console.log("Arithmetic Operators:");
console.log(a+b);
console.log(a-b);
console.log(a/b);
console.log(a*b);
console.log(a%b);

console.log("Comparison Operators")
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a===b);


console.log("Logical Operators");
console.log((a>b)&&(b<a));
console.log((a<b)||(b<a));


console.log("Increment and Decrement Operator");
console.log(a);
// pre icrement
console.log(++a);
// Post Increment
console.log(a++);
console.log(a)

console.log("Decrement Operator:");
console.log(a);
// pre-decrement
console.log(--a);
// post decrement
console.log(a--);
console.log(a);

// Assignment Opeartor:

let c = 5;
c+= 5;
 console.log("c:", c)

let d = 4;
d-=3;
console.log(d);

// Conditional Statements:
// if
console.log("if:")

if(a<b) {
    console.log("A is greater than B");
};

// If else :
if(a>b) {
    console.log("A is Greater than B");
} else {
    console.log("B is Greater than A");
}

// if-else-if :

let marks = 80;
if(marks>=90) {
    console.log("Excellent");
} else if(marks>=80) {
     console.log("Good");
} else if (marks>=70) {
    console.log("Average");
} else {
    console.log("Failed");
}


// Switch :

let day = 3;
switch(day) {
    case 1:
        console.log("Monday");
        break;

        case 2:
            console.log("Tuesday");
            break;

            case 3:
                console.log("Wednesday");
                break;

                case 4:
                    console.log("Thursday");

                    default :
                    console.log("Invalid day")
}

