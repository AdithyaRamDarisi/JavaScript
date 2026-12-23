const company = {
    companyName: "NYB Infotech"
};

const department = {
    departmentName: "Development"
};

const employee = {
    employeeName: "Adithya"
};

Object.setPrototypeOf(department, company);
Object.setPrototypeOf(employee, department);

console.log(employee.employeeName);
console.log(employee.departmentName);
console.log(employee.companyName);