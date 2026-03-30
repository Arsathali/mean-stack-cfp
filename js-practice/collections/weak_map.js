
let weakMap = new WeakMap();
let map = new Map();

let obj1 = {};
let obj2 = {};


// Set (only objects allowed as keys)
weakMap.set(obj1, "data1");
weakMap.set(obj2, "data2");

map.set(obj1, "data1");
map.set(obj2, "data2");

console.log(weakMap.get(obj1));
console.log(map.get(obj1));

obj1 = null;

/* 
=>Map
Still holds the object as key
Object cannot be garbage collected
Memory is still occupied

=>WeakMap
Does NOT prevent garbage collection
Since no reference exists → object is eligible for GC
Entry may be removed anytime
*/
console.log(map.get(obj1));
console.log(weakMap.get(obj1));


// Private data storage
let privateData = new WeakMap();

function User(name) {
    let obj = {};
    privateData.set(obj, {name});
    return obj;
}

let u1 = User("Arsha");
// privateData.get(u1) is accessible only via reference
console.log("Private:", privateData.get(u1));