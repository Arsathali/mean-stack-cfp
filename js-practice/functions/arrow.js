
// Basic
const add = (a, b) => a + b;
console.log(add(5, 3));

// Single param
const square = x => x * x;
console.log(square(4));

// No param
const greet = () => "Hello";
console.log(greet());

// Factorial
const factorial = n => {
    let res = 1;
    for (let i = 1; i <= n; i++) {
        res *= i;
    }
    return res;
};

console.log(factorial(5));