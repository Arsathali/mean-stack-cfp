
const user = { 
    name: "Arsha", 
    address: { 
        city: "Chennai" 
    }
};

console.log(user.address?.city); // "Chennai"
console.log(user.contact?.phone); // undefined it doesn't throw error


const user2 = { 
    name: "Arsha", 
    greet() { 
        return "Hi";
    } 
};

console.log(user2.greet?.());   // "Hi"
console.log(user2.sayBye?.());  // undefined (no error)

const users = [{ name: "Arsha" }];

console.log(users[0]?.name); // "Arsha"
console.log(users[1]?.name); // undefined

