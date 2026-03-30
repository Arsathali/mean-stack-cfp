

//strings functions
let string = "hello world";

console.log(string.length);              // 11
console.log(string.toUpperCase());       // HELLO WORLD
console.log(string.toLowerCase());       // hello world
console.log(string.includes("world"));   // true
console.log(string.startsWith("he"));    // true
console.log(string.endsWith("ld"));      // true
console.log(string.slice(0, 5));         // hello
console.log(string.replace("world", "JS"));
console.log(string.split(" "));          // ["hello", "world"]
console.log(string.trim());              // removes spaces


//number functions
let num = 12.345;

console.log(num.toFixed(2));      // "12.35"
console.log(num.toString());      // "12.345"
console.log(Number.isInteger(10)); // true
console.log(Number.isNaN(NaN));    // true

console.log(Math.round(4.6));  
console.log(Math.floor(4.9));  
console.log(Math.ceil(4.1));   
console.log(Math.random());    
console.log(Math.max(1, 5, 3));


//boolean
let val = true;
console.log(val.toString());  // "true"