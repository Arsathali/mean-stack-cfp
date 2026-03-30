

//creating map
let userMap = new Map();
let map2 = new Map([["arsath",22],["ali",33]]);

console.log(userMap);
console.log(map2);

// Add values
userMap.set("name", "Arsha");
userMap.set("age", 21);
userMap.set("isStudent", true);

// Get values
console.log("Name:", userMap.get("name"));

// Check key
console.log("Has age?", userMap.has("age"));

// Size
console.log("Size:", userMap.size);

console.log(userMap);

// Iterate
for (let [key, value] of userMap) {
    console.log(key, value);
}

// Overwrite value
userMap.set("age", 22);
console.log("Updated age:", userMap.get("age"));

// Delete
userMap.delete("isStudent");

console.log(userMap);


// 1. Count frequency of elements
let arr = [1, 2, 2, 3, 3, 3];
let freqMap = new Map();

for (let num of arr) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
}
console.log("Frequency:", freqMap);

// 2. Find first non-repeating character
let str = "aabbcdde";
let charMap = new Map();

for (let ch of str) {
    charMap.set(ch, (charMap.get(ch) || 0) + 1);
}

for (let [ch, count] of charMap) {
    if (count === 1) {
        console.log("First non-repeating:", ch);
        break;
    }
}