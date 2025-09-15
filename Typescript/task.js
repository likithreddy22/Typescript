var EmployeeSalary = /** @class */ (function () {
    function EmployeeSalary(ID, Name, salary) {
        this.EmpID = ID;
        this.EmpName = Name;
        this.BasicSalary = salary;
        this.HRA = this.BasicSalary * 0.20;
        this.DA = this.BasicSalary * 0.10;
        this.GrossSalary = this.BasicSalary + this.HRA + this.DA;
    }
    EmployeeSalary.prototype.EmployeeDetails = function () {
        console.log("EMID = ".concat(this.EmpID));
        console.log("EMName = ".concat(this.EmpName));
        console.log("BasicSal = ".concat(this.BasicSalary));
        console.log("HRA(20%) = ".concat(this.HRA));
        console.log("DA(10%) = ".concat(this.DA));
        console.log("GrossSal = ".concat(this.GrossSalary));
    };
    return EmployeeSalary;
}());
var employe = new EmployeeSalary(2210, "virat", 10000);
employe.EmployeeDetails();
