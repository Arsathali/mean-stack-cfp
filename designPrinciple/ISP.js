
//INTERFACE SEGRAGATION PRINCIPLE

//Bad

class Worker{
    work(){};
    eat(){};
}

class Human extends Worker{
    work(){};
    eat(){};
}

// Clent should not be forced to depend on classes method that they not use
class Robot extends Worker{
    work(){};
    eat(){
        throw new Error("Robot Cannot Eat")
    };
}


//Good
/* 
    Instead of creating large interface just create multiple smaller
    interfaces , so that class can implement what they actually need
*/

class Workable {
    work() {}
}

class Eatable {
    eat() {}
}

class Human {
    constructor() {
        this.workable = new Workable();
        this.eatable = new Eatable();
    }

    work() {
        this.workable.work();
    }

    eat() {
        this.eatable.eat();
    }
}

class Robot {
    constructor() {
        this.workable = new Workable();
    }

    work() {
        this.workable.work();
    }
}