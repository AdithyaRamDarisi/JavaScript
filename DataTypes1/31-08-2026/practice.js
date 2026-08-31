let bigint = 1283089383939828202;
console.log(bigint);

// Objects:
let person = {
    name:`Adithya`,
    age:23,
    place:`Ongole`,
    State:`Andhra Pradesh`
}
console.log(person)

let person1 = {
    name:`Ram`,
    age:24,
    place:`Vijayawada`,
    State:`Andhra Pradesh`
}
console.log(person1)

// Arrays:=
let fruits = [`Apple`,`Mango`,'Guava']
console.log( fruits[0])


// Functions:=
function hero(){
    console.log(`He is an actor`);
}
hero();

function salary(name,days){
    var perDay = 2000;
    console.log(name,`'s`,"Monthly salary is", perDay*days);
    console.log("Execution Sucessfull")
    return perDay*days
}
salary("Adithya",25)
salary("Ram",30)

// Date:=

let today = new Date;
console.log(today);

// set:=

let set = ([1,2],[3,5]);
console.log(set)