
/*---------- Encapsulation ---------*/

class Employee{
    #salary;  //private feild, it should be declared in class level

    constructor(name,age,salary){
        this.name = name; // automatic declaration
        this.age = age;  // automatic declaration
        this.#salary = salary;
    }
    get salary(){  // get and set is keyword, it is actually a property not a function but internally it  is a function 
        return this.#salary;
    }

    set salary(salary){
        this.#salary = salary;
    }
}

const emp = new Employee("Arsath",22,12000);
console.log(emp.name);
console.log(emp.salary);  // getter
emp.salary = 30000;  // setter
console.log(emp.salary);





//can be also acheived by hosting

function createUser(userName){
    let _userName = userName;

    function create(){
        return _userName;
    }

    return create;
}

let create = createUser("Arsath");
let uname = create();

console.log(uname);