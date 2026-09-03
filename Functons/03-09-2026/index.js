// Functions:Functions are the reusable block of code which are used to perform a task when they are called.

function greet(name,age){
    console.log(`Hello ${name} Happy Birthday,You are ${age} years old now`)
}
greet("Adithya",24);

// Default Parameters:
function greet(name) {
    console.log(`Hello ${name}`);
}

greet("Adithya");
greet();

// Rest Parameter:

function add(...numbers){
    let total = 0;
    for(let number of numbers) {
        total += number;
    }
    return total;
}
console.log(add(20,89,90));