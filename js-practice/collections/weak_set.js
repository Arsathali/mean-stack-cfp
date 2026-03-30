

let weakSet = new WeakSet();

let o1 = {};
let o2 = {};

weakSet.add(o1);
weakSet.add(o2);

console.log("Has o1?", weakSet.has(o1));

// Remove reference
o1 = null; // eligible for GC