
"use strict";


//synchronous Execution (default js behavior)
function func1(){
    
    let start = Date.now();
    let end = start + 5000;
    console.log("func 1 started Executing...");
    while(Date.now() < end){
    }
    console.log("func 1 completed Execution...");
}

function func2(){
    let start = Date.now();
    let end = start + 5000;
    console.log("func 2 started Executing...");
    while(Date.now() < end){
    }
    console.log("func 3 completed Execution...");
}

function func3(){
    let start = Date.now();
    let end = start + 5000;
    console.log("func 3 started Executing...");
    while(Date.now() < end){
    }
    console.log("func 3 completed Execution...");
}

//after one function executes only next function runs the execution
//So it is blocking the code
func1();
func2();
func3();


//Asynchronous Execution

/* 
    Here we make the Async task which means 
    Time Consuming task inside a Timer function as An CallBack
    that will execute After some time By Web API's introduced by Browser 
    that Taken out by Node Js API 
*/

function fun1(){
    console.log("func 1 completed Execution...");
}

function fun2(){
    let start = Date.now();
    let end = start + 5000;
    console.log("func 2 started Executing...");
    while(Date.now() < end){
    }
    console.log("func 2 completed Execution...");
}

function fun3(){
    
    console.log("func 3 completed Execution...");
}

fun1();
setTimeout(fun2,3000); //here the fun2 is non-blocking async operation
fun3();


//Event loop will look for the stack is empty and 
// add callback to stack from queue that who added to queue first(fifo)
console.log("1");

setTimeout(() => {
  console.log("2");
}, 1000);

setTimeout(() => {
  console.log("3");
}, 0);

console.log("4");

