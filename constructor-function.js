function Student(name, course, age) {
    this.name = name;
    this.course = course;
    this.age = age;
}

const studentOne = new Student("Adithya", "React", 23);
const studentTwo = new Student("Rahul", "JavaScript", 22);

console.log(studentOne);
console.log(studentTwo);