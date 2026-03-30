
let str = "bridgeLabs";
console.log(str.toUpperCase());
console.log(str.length);

//reverse a string

let rev = "";

for(let i = str.length-1 ; i>=0; i--){
    rev+=str[i];
}
console.log("Reversed:" , rev);

// Palindrome check
if (str === rev) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}

// Count vowels
let count = 0;
let vowels = "aeiou";

for(let ch of  str.toLowerCase()){
    if(vowels.includes(ch)) count++; 
}
console.log("Vowel Count: " ,count);

//replace
let sentence = "I love JS";
console.log(sentence.replace("JS", "JavaScript"));

// Substring
console.log(sentence.slice(2, 6));


