

let obj = {};

obj.id = 1;

//to get property descriptor 
console.log(Object.getOwnPropertyDescriptor(obj,'id'));


//by default every flags are true
Object.defineProperty(obj , "name" , {
    value : "arsha",
    writable : false,
    enumerable : false, //hidden from for..in and Object.keys
    configurable : false
});

console.log(obj);


obj.name = "ali"; // cannot change (writable)
console.log(obj.name);

for (const key in obj) {
    const element = obj[key];
    console.log(element); 
}


delete obj.name; //cannot delete it
delete obj.id; //deleted

console.log(obj.name, obj.id);


