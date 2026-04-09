
//Normal functions

function addition(a,b,c){
    return a+b+c;
}


console.log(addition(2,3,4));


//currying style

function add(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}

console.log(add(2)(3)(4));

// very reusable

//without currying
function multi(a,b){
    return a*b;
}
console.log(multi(2,5));
console.log(multi(2,6));
console.log(multi(2,7)); 

//here the one argument is fixed no need to write that again

//arrow function (very clean)

let multiply = a => b => a*b;

let double = multiply(2);

console.log(double(5));
console.log(double(6));
console.log(double(7));


//for partial applications
// (fixing(pre-filling) some of argunments and return a functioon for remaing arguments)

const greet = greeting => name => `${greeting} ${name}`;

const sayHello = greet("Hello");

console.log(sayHello("Arsha"));
console.log(sayHello("John"));