// Abstract Class
abstract class Department {
    // Static property
    static fiscalYear = 2025;

    // Constructor
    constructor(
        public id: string,
        private name: string,
        readonly created: Date
    ) {}

    // Getter
    get fullName(): string {
        return this.name;
    }

    // Abstract method
    abstract describe(): void;
}

// Child Class
class ITDepartment extends Department {
    constructor(id: string) {
        super(id, "IT", new Date());
    }

    // Implement abstract method
    describe(): void {
        console.log("IT Dept #" + this.id);
    }
}

// Create object
const it = new ITDepartment("D101");

// Access properties
console.log("Department ID:", it.id);
console.log("Department Name:", it.fullName);
console.log("Created On:", it.created);
console.log("Fiscal Year:", Department.fiscalYear);

// Call method
it.describe();
