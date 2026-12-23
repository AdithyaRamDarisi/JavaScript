function Employee(name) {
    this.name = name;
}

Employee.prototype.display = function () {
    console.log(`${this.name} is working`);
};

const employeeOne = new Employee("Adithya");

employeeOne.display();

console.log(Object.getPrototypeOf(employeeOne) === Employee.prototype);