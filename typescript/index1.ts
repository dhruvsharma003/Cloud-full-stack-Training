interface Payable {
    calculateSalary(): number;
}


class FullTimeEmployee implements Payable {
    private monthlySalary: number;

    constructor(monthlySalary: number) {
        this.monthlySalary = monthlySalary;
    }

    calculateSalary(): number {
        return this.monthlySalary;
    }
}

class Contractor implements Payable {
    private hourlyRate: number;
    private hoursWorked: number;

    constructor(hourlyRate: number, hoursWorked: number) {
        this.hourlyRate = hourlyRate;
        this.hoursWorked = hoursWorked;
    }

    calculateSalary(): number {
        return this.hourlyRate * this.hoursWorked;
    }
}

const emp1 = new FullTimeEmployee(50000);
const emp2 = new Contractor(500, 120);

console.log("Full-Time Employee Salary:", emp1.calculateSalary());
console.log("Contractor Salary:", emp2.calculateSalary());
