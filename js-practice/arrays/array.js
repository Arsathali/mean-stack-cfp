

// Create array
let arr = [10, 20, 30, 40, 50];

// Access elements
console.log("First:", arr[0]);
console.log("Last:", arr[arr.length - 1]);

// Add & remove
arr.push(60);
arr.unshift(5);
arr.pop();
arr.shift();

//iterate an array
for(let i =0; i<arr.length; i++){
    console.log("Index",i,"Value",arr[i]);
}


//find max
let max = arr[0];

for(let i=0; i<arr.length; i++){
    if(max < arr[i]){
        max = arr[i];
    }
}
console.log("Maximum element: ", max);

// Reverse array
let reversed = [];
for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
}
console.log("Reversed:", reversed);

// Remove duplicates
let nums = [1, 2, 2, 3, 4, 4];
let unique =[];
for(let i=0; i<arr.length; i++){

    if(!unique.includes(arr[i])){
        unique.push(arr[i]);
    }
}
console.log("Unique:", unique);

// Merge arrays
let a = [1, 2];
let b = [3, 4];
let merged = a.concat(b);
console.log("Merged:", merged);