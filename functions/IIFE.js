

//syntax 
(function fun(){})();

//encapsulation
let obj = (function (){
    let username = "private"; //private variable

    return {
        getName: function () {
        return username;
        },
        setName: function (name) {
        username = name;
        }
    }
})();

console.log(obj.getName());