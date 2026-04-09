

/* ------- Shallow copy -------------------*/

//copy reference 

let a = { x: 1};

let b = a; // copies address;
b.x = 20;

console.log(a.x); 


// By spread Operator 
//one level
let obj1 = {
    id : 1,
    name : "arsath",
}

let obj2 = {...obj1}; // one level copying
obj2.name = "Ali";

console.log(obj1.name); 

//nested object
let nestedObj1 = {
    id : 1,
    name : "arsath",
    address : {             // it has its own address
        city : "trichy",
        state : "tamilnadu"
    }
}

// let copyObj = {...nestedObj1}; //nested copying
let copyObj = Object.assign(nestedObj1); // by using assign method
copyObj.address.city = "bangalore";

console.log(nestedObj1.address.city); // both the objects address object will pont to the same object



// shallow Copy in Arrays

let arr1 = [1,2,3,4,5];
// arr2 = {...arr1}; // shallow copy 
arr2 = arr1.slice(); // using slice method
arr2[0] = 5;
console.log(arr1[0]);


// nested Array
let nestedArr1 = [[1,2,3,4],[5,6,7,8]];

let arrCopy = {...nestedArr1};

arrCopy[0].push(9);

console.log(nestedArr1[0]);  // nested reference is same for both Arrays




