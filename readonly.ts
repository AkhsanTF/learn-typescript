interface Employee {
  readonly employeeId: number;
  startDate: Date;

  name: string;
  department: string;
}

const employee: Employee = {
  employeeId: 9,
  startDate: new Date(),
  name: "Zakt",
  department: "UIN",
};

employee.name = "Akhsan";
employee.employeeId = 1;

console.log(employee);
