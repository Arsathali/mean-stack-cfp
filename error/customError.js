

/* -------- Error Handling --------------*/

class APIError extends Error{

    constructor(message,statusCode){
        super(message);
        this.name = "APIError";
        this.statusCode = statusCode;
    }
}


function fetchData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = false;
            if(!success){
                reject(new APIError("Cannot fetch the data",500));
            }else{
                console.log("Fetching Data.....");
                resolve({id:1,name : "arsha"});
            }
        },2000);
    });
}


fetchData()
.then()
.catch((e)=>{
    if(e instanceof APIError){  //checking if it was my type of error
        console.log(e.name);
        console.log(e.statusCode);
        console.log(e.message);
    }else{
        console.log("Some Other Error",e.message);
    }
});