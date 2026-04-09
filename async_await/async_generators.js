
//normal generators
// It is a function that can pause and resume the execution

function* gen(){
    yield 'A';  //It will pause the execution and returns value
    yield 'B';
    yield 'C';
}

let g = gen();
console.log(g.next()); // { value: 1, done: false }
console.log(g.next()); // { value: 2, done: false }
console.log(g.next()); // { value: 3, done: false }
console.log(g.next()); // { value: undefined, done: true }


async function* asyncGen() {
    yield 1;  //this will pause and return a promise

    try{
    await new Promise((res,rej) => setTimeout(()=>rej("resolved"),2000));
    }catch(e){
        console.log(e);
        
    }
    yield 2;

    yield 3;
}

let asGen = asyncGen();

async function run() {
    for await (const value of asGen) {
        console.log(value);
    }
}

run();

//manual handling of promises without for await of..
// asGen.next().then((v)=>console.log(v));
// asGen.next().then((v)=>console.log(v));
// asGen.next().then((v)=>console.log(v));
