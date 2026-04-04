

//----------------Polyfills Foreach------------------------------
// Inbuilt foreach
let num = [1,2,3,4,5];

//callback
let cb = function(val){
    console.log(val);
}

// num.forEach(cb);

//Our Custom Polyfill for forEach 

Array.prototype.myForEach = function(callback){
      
    for(let index = 0 ; index < this.length ; index++){
        callback(this[index],index,this);
    }
}

// num.myForEach(cb);


//-------------Polyfill for Map-----------------------------------
//Inbuilt Map


let mpCallBack = function(val){
    return val * 5;
}
let mapRes = num.map(mpCallBack);


//Polyfill for map
Array.prototype.myMap = function(callback){
    let temp = [];

    for(let index = 0; index < this.length ; index++){
        temp[index] = callback(this[index]);
    }
    return temp;
}
let myMapRes = num.myMap(mpCallBack); 
console.log(myMapRes);



