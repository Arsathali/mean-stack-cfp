

//There is no Abstract keyword 
//We need to acheive manually

class ParentAbs{

    constructor(){  // Cannot create Instance of ParentAbstract
        if(this.constructor === ParentAbs){
            throw new Error("Cannot create object of abstract class");
        }
    }

    create(){
        throw new Error("Method 'create()' must be implemented")
    }
}

class ChildImp extends ParentAbs{

    //Implementing the abstract method
    create(){
        console.log("Implemented....");
        
    }
}

let child = new ChildImp();
