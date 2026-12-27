const employee = {
    name: "Dhruvik",
    role: "Programmer Analyst",
    company: "Meditab"
};

console.log(employee.name);
console.log(employee.role);

employee.role = "AI & java Developer";
employee.age = 22;
delete employee.company;
console.log(employee);

const {name, role } = employee;
console.log(name);
console.log(role);