

// Create Set
let set = new Set([1, 2, 2, 3, 4]);

console.log(set);

// Add
set.add(5);
set.add(2); // ignored (duplicate)

// Check
console.log("Has 3?", set.has(3));

// Delete
set.delete(4);

// Size
console.log("Size:", set.size);

// Iterate
for (let val of set) {
    console.log(val);
}


//print unique numbers
let nums = [1,2,2,2,3,3,4,4,5];
let unique = [...new Set(nums)];
console.log(unique);

//union
let a = [1,2,3];
let b = [3,4,5];
let union = new Set([...a,...b]);
console.log(union);

//intersection
let intersection = [...new Set(a)].filter(x=> new Set(b).has(x));
console.log(intersection);

