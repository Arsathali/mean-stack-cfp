
//global scope
let globalVar = 100;
let UserName = "Arsath"; 

function fun1(){
    let var1 = 10;  // function scoped
    var var2 = 20;  //function scoped
    console.log(var1);
    console.log(var2);
}

// console.log(var1); //gives refernce error
// console.log(var2);
//console.log(globalVar);  //can be accecced anywhere


function fun2(){
    
    let age = 22;

    if(age >=18){
        var message = "Eligible to vote";  // var is not block scoped so it hoisted outside the block scope to previous scope
        console.log(message);
    }

    console.log(message);
}

fun2();


//scope chain

let temperature = 18;  // accessed everywhere 

function checkTemp(){

    let city = "trichy";  // can be accessed in function and its block scope

    if(temperature > 10){
        let message = `${city} is more than 10`; // can be accessed only inside block scope
        console.log(message);
    }
}

checkTemp();