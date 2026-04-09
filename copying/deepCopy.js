
/*-----------Deep Copy --------------- */

// object copy

let obj1 = {
    id : 1,
    name: "Arsath",
    address : {
        city : "trichy",
        state : "tamilnadu"
    }
}

let obj2;
obj2 = structuredClone(obj1);

obj2.address.city = "Bangalore";

console.log(obj1.address.city);  // each object have different nested references
console.log(obj2.address.city)

// Array Copy 

let arr1 = [[1,2,3,4],[5,6,7,8]];

let arr2 = structuredClone(arr1);

arr2[0].push(100);

console.log(arr1[0]);
console.log(arr2[0]);
 