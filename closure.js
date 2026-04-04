
//closures

/* 
--> Inner function remembers the value of outer function even after
the outer function stack has executed completely.
--> the Inner Function remembers outer function data as that forms a closure
*/
function outerFun(){

    let x = 10;

    let innerFun = function(){
        console.log(x);
    }

    return innerFun;
}

exmp = outerFun();
exmp();



//example 2
function createCounter(){

    let count = 0;

    function counter(){
        console.log(++count);
    }

    return counter;
}

let counterA = createCounter();
counterA();
counterA();
counterA();

let counterB = createCounter();
counterB();
counterB();
counterB();