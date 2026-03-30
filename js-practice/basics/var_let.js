

//var is functions scoped
//it is hoisted outside the block scope

if(true){
    let i = 100;

    if(i>50){
        var res = "greater than 50";
    }
    console.log("var res is hoisted outside the block",res)
}


for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var:", i), 1000);
}
// Output: 3 3 3

for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 1000);
}

console.log(num1); //undefined
console.log(num2); //tdz
var num1 = 50;
let num2 = 50;