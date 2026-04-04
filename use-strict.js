
"use strict";


// 1.No Implicit Globals
x = 10;
console.log(x);


//2.cannot acces global Objects by regular function calls in strict mode
function show(){
    this.global = [];
    console.log(this);
}
show();

//3.Silent Errors Become Errors
let obj = {
    name : "arsath",
    age : 10
}

Object.freeze(obj);
obj.name = "ali";
console.log(obj.name);

//4.No Deleting Variables
let y = 10;
delete y;

//5.No Duplicate Parameters
function sum(a, a) {}


//6.Cannot use octals
let x = 010;


//7. Argument decoupling
/*
    Non-strict:
    arguments[0] and a are linked
    Strict:
    They are separate values
Why?
*/
function test(a) {
  arguments[0] = 100;
  console.log(a); // 1
}

test(1);

