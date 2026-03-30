

let arr = [1,2,3,4,5];

//map
let squared = arr.map(x => Math.sqrt(x));
console.log("Squared: ",squared);

// filter
let even = arr.filter(num => num % 2 === 0);
console.log("Even:", even);

// reduce (sum)
let sum = arr.reduce((acc, num) => acc + num, 0);
console.log("Sum:", sum);

// reduce (max)
let max = arr.reduce((acc, num) => num > acc ? num : acc);
console.log("Max:", max);