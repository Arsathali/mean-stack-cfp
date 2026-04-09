

function getUserData(callback){
    setTimeout(() => {
        callback(null,{id:1,name:"Arsha",email:"arsath17@gmail.com"});
    }, 1000);
}

//normal callback way....
getUserData((err,data)=>{
    if(err){
        console.log(err);
    }else{
        console.log(data);
    }
});


//Promisification
function getDataPromise(){
    return new Promise((resolve,reject)=>{
        getUserData((err,data)=>{
            if(err){
                reject(err);
            }else{
                resolve(data);
            }
        });
    })
}


getDataPromise()
.then((data)=>console.log(data))
.catch((err)=>console.log(err));
