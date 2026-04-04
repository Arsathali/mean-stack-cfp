

/*
Spread -> to Expand or to Spread Out elements
Rest -> to collect multiple values into single variable
 */

//-------------------spread Operator-------------------------------

//1.with arrays

let arr = [1,2,3,4];
let arrcopy = [...arr]; //copies values (shallow copy)


//2.Combine arrays
let arr1 = [1,2,3];
let arr2 = [4,5,6];
let resArr = [...arr1,...arr2];


//3.spread with object
let obj1 = {name : "arsath"};
let obj2 = {age : 22};
let resObj = {...obj1,...obj2};
console.log(resObj);

//overidding
const obj = { a: 1, b: 2 };

const newObj = { ...obj, b: 10 };
console.log(newObj);



//4.spread With strings
let str = "hello";
let strArr = [...str];
console.log(strArr);

//5.spread in Function Calls


function add(a, b, c) {
  return a + b + c;
}
const nums = [1, 2, 3];
add(...nums); 


//-------------------Rest Operator-------------------------------

//rest in function param
function subtract(...num){
    console.log(num);
}

subtract(1,2,3,4,5);

//rest with destructuring
const array = [1, 2, 3, 4];

const [a, b, ...rest1] = array;

console.log(a); // 1
console.log(b); // 2
console.log(rest1); // [3, 4]

//rest with object destructuring
const ob = { name: "Arsha", age: 22, city: "Chennai" };

const { name, ...rest2 } = ob;

console.log(name); // Arsha
console.log(rest2); // { age: 22, city: "Chennai" }





