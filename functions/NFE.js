
//Named Function Expression

let res = function fun(){
    //when you need to access the function for recursion
    fun();
    // res(); //you can also use this but not recommened because it depends on outer variable it can be null in future
};

let another = res;
res = null;

another();
