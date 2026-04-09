

/* ------------- Polymorphism ---------------------- */
class Employee{

    constructor(name,salary){
        this.name = name;
        this.salary = salary;
    }

    work(){
        console.log(`${this.name} will work on basic work....`);
    }

    increment(){
        console.log(`${this.name} salary incremented to ${this.salary + this.salary*0.2}`);
    }
}

class Developer extends Employee{

    // constructor(name){  // default constructor provided by JS
    //     super(name);
    // }

    work(){  // overriding
        console.log(`${this.name} will work as ${this.stack} Developer`);
    }

    increment(){
        console.log(`${this.name} salary incremented to ${this.salary + this.salary*0.5}`)
    }

    develop(){
        console.log(`${this.name} is a developer`);
    }
}

class Manager extends Employee{

     increment(){
        console.log(`${this.name} salary incremented to ${this.salary + this.salary*0.7}`)
    }
}

let emp = new Employee("General",20000);
let dev = new Developer("Arsath",30000);
let mn = new Manager("rayaan",40000);


//One method performs different Operations 
//1:3 one Method many behaviour

emp.increment();
dev.increment();
mn.increment();