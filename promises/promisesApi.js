

function getUser(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("User data")
        },2000);
    });
}

function getPosts(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            reject("Failed to fetch post");
        },2000);
    });
}

function getComments(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Commands data")
        },2000);
    });
}

//promise.all()
Promise.all([getUser(),getPosts(),getComments()])
.then((result)=>console.log(result))
.catch((error)=>console.log(error));


Promise.allSettled([getUser(),getPosts(),getComments()])
.then((result)=>console.log(result))
.catch((error)=>console.log(error));


//Promise.race();

function fetchData() {
  return new Promise(res => setTimeout(() => res("Data loaded"), 2000));
}

function timeout() {
  return new Promise((_, rej) =>
    setTimeout(() => rej("Request timed out"), 1000)
  );
}

Promise.race([fetchData(), timeout()])
  .then(res => console.log(res))
  .catch(err => console.log(err));

  
//Promise.any 

function server1() {
  return new Promise((_, rej) =>
    setTimeout(() => rej("Server 1 failed"), 1000)
  );
}

function server2() {
  return new Promise(res =>
    setTimeout(() => res("Server 2 success"), 2000)
  );
}

function server3() {
  return new Promise(res =>
    setTimeout(() => res("Server 3 success"), 3000)
  );
}

Promise.any([server1(), server2(), server3()])
  .then(res => console.log(res))
  .catch(err => console.log("All failed:", err));