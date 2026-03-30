

// Array Destrcturing

let arr = [10,20,30,40,50];

// Basic
let [a,b] = arr;

//skip values
let [x, , , z] = arr;
console.log(x,z);

// Default values
let [p , q , r = 100, s = 200] = [5, 6];
console.log(p, q, r, s);

// Swap variables
let m = 1, n = 2;
[m, n] = [n, m];
console.log("Swapped:", m, n);

// Rest operator
let [first, ...rest] = arr;
console.log("First:", first);
console.log("Rest:", rest);


//Object Destructuring

let user = {
    name: "Arsha",
    age: 21,
    town: "Chennai"
};

//basic
let {name, age , town} = user;
console.log(name, age, town);

// Rename variables
let {city: location} = user;
console.log("Location:", location);

// Default values
let {country = "India"} = user;
console.log("Country:", country);

// Nested object
let person = {
    id: 1,
    details: {
        email: "test@gmail.com",
        address: {
            city: "Chennai"
        }
    }
};

let {
    id,
    details : {
        email ,
        address : {city}
    }
} = person;

console.log(id,email,city);


// 1. Extract values from array of objects
let students = [
    {name: "A", marks: 80},
    {name: "B", marks: 90}
];

for (let {name, marks} of students) {
    console.log(name, marks);
}