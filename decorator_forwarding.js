

function add(a,b){

    console.log("adding in add function");
    return a+b; 
}

function sqrt(a){

    console.log("Sqrt function....");
    return Math.sqrt(a); 
}

//decorator function
function decorator1(fun){

    return function(...arg){

        console.log("before Calling");
        let result = fun(...arg);  // this is correct way of forwarding
        console.log("After Calling");
        return result;
    }
}

let decoratedAdd = decorator1(add);
let decoratedSqrt = decorator1(sqrt);

// console.log(decoratedAdd(1,3));
// console.log(decoratedSqrt(9));


//why forward is used Mainly (THIS)


let obj = {
    name: "arsath",
    show(...arg) {
        console.log("hello " + this.name);
        console.log(arg);
    }
};

function decorator2(func) {
    return function (...arg) {
        console.log("Updated Decorator function");
        func.apply(this,arg); // forwarding
    };
}

// attach decorated function back to object
obj.show = decorator2(obj.show);

// call through object so only this can be used
obj.show(1, 2, 3);




