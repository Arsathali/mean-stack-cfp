

/* ------------- Inheritance -------------- */
//super keyword doesnt exists
//this() does'nt exists , no local chaining


class Employee{

    constructor(name){
        this.name = name;
    }

    work(){
        console.log(`${this.name} will work on basic work....`);
    }
}

class Developer extends Employee{

    constructor(name,stack){
        super(name);
        this.stack = stack;
    }

    work(){  // override
        console.log(`${this.name} will work as ${this.stack} Developer`);
    }

    develop(){
        console.log(`${this.name} is a developer`);
    }
}

let emp = new Employee("Arsath");
console.log(emp.name);
emp.work();

let dev = new Developer("arsath","Mean");
console.log(dev.name,dev.stack);
dev.develop();
dev.work();
