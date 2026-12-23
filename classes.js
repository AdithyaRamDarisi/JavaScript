class Employee {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }

    displayDetails() {
        console.log(`Name: ${this.name}`);
        console.log(`Role: ${this.role}`);
    }
}

const employeeOne = new Employee("Adithya", "Developer");

employeeOne.displayDetails();