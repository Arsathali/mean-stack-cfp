// if-else
let num = 10;

if (num > 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

// if-else if
let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}

// switch
let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Other day");
}

// loops
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let i = 1;
while (i <= 3) {
    console.log(i);
    i++;
}


// 1. Sum of first N numbers
let n = 5;
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum += i;
}
console.log("Sum:", sum);

// 2. Factorial
let fact = 1;
for (let i = 1; i <= 5; i++) {
    fact *= i;
}
console.log("Factorial:", fact);

// 3. Reverse number
let num2 = 1234;
let rev = 0;

while (num2 > 0) {
    let digit = num2 % 10;
    rev = rev * 10 + digit;
    num2 = Math.floor(num2 / 10);
}
console.log("Reversed:", rev);

// 4. Prime check
let number = 7;
let isPrime = true;

for (let i = 2; i < number; i++) {
    if (number % i === 0) {
        isPrime = false;
        break;
    }
}
console.log(isPrime ? "Prime" : "Not Prime");

// Break & continue
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    if (i === 5) break;
    console.log(i);
}