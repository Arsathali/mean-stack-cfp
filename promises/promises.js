
/* ---------- Promises ------------------*/

function login(username,password){

    return new Promise((resolve,reject)=>{

          setTimeout(() => {
                if(username === "arsath" && password === 123){
                    console.log("User Logged In...")
                    resolve({
                            id:1,
                            name:"arsath"
                            });
                }else{
                    reject("Login Failed.....");
          }
          }, 2000);
        }
    );
}

function fetchProfile(userId){

    return new Promise((resolve,reject)=>{

          setTimeout(() => {
                if(userId == 1){
                    console.log("Profile got fetched...");
                    resolve({
                        bio : "js programmer",
                        profile_pic : "nn.png",
                        followers : 200,
                        following : 300
                    });
                }else{
                    reject("profile fetch Failed.....");
          }
          }, 2000);
        }
    );
}


function getPost(id){

    return new Promise((resolve,reject)=>{

          setTimeout(() => {
                if(id == 1){
                    console.log("Post got fetched...");
                    resolve({postId:1,image:"http/image.png"});
                }else{
                    reject("post fetch Failed.....");
          }
          }, 2000);
        }
    );
}

login("arsath",123)
.then((userObj)=>fetchProfile(userObj['id']))
.then((profile) => getPost(1))
.catch((message)=>console.log(message));
