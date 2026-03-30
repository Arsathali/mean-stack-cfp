
let num = 5;
console.log(num);

//conversion 
let a = "123";
console.log(Number(a));

//random number from 1-100
let random = Math.floor(Math.random() * 100) + 1;
console.log(random);

// Check integer
let number = 123.55;
console.log(Number.isInteger(number));

// Rounding
let val = 12.4445;
console.log(val.toFixed(2));

// Sum of digits
let n = 1234;
let sum = 0;

while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
}
console.log("Sum of digits:", sum);





