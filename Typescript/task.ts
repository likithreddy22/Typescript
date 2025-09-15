class EmployeeSalary {
    EmpID : number ;
    EmpName : string ;
    BasicSalary : number ;
    HRA : number;
    DA : number;
    GrossSalary: number;

    constructor(ID : number, Name : string, salary : number) {
        this.EmpID = ID;
        this.EmpName = Name;
        this.BasicSalary = salary;

        this.HRA = this.BasicSalary * 0.20 ;
        this.DA = this.BasicSalary * 0.10 ;
        this.GrossSalary = this.BasicSalary + this.HRA + this.DA;

    }
  
    EmployeeDetails() {
       
        console.log(`EMID = ${this.EmpID}`);
        console.log(`EMName = ${this.EmpName}`);
        console.log(`BasicSal = ${this.BasicSalary}`);
        console.log(`HRA(20%) = ${this.HRA}`);
        console.log(`DA(10%) = ${this.DA}`);
        console.log(`GrossSal = ${this.GrossSalary}`);

    }
}

let employe = new EmployeeSalary(2210, "virat", 10000);
employe.EmployeeDetails();



