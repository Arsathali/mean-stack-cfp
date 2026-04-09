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

//async Await way

async function run() {
    try{
        const user = await login("arsath",123);
        await fetchProfile(user.id);
        await getPost(user.id);
    }catch(err){
        console.log(err);
    }
}

run();