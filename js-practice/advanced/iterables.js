
//array iterbale
let arr = [1, 2, 3];

// for...of
for (let value of arr) {
    console.log(value);
}

// Spread
let copy = [...arr];
console.log("Copy:", copy);


//String iterable
let str = "hello";

for (let ch of str) {
    console.log(ch);
}

let chars = [...str];
console.log(chars);

//Map iterable
let map = new Map([
    ["a", 1],
    ["b", 2]
]);

for (let [key, value] of map) {
    console.log(key, value);
}

//set Iterable
let set = new Set([1, 2, 3]);

for (let val of set) {
    console.log(val);
}

