
/*
    Creating servers using NodeJs
*/
import { createServer } from "http";

const server = createServer((req,res) => {

    res.setHeader("Content-Type","application/json");

    //Get /
     if (req.method === "GET" && req.url === "/") {
        res.end(JSON.stringify({ message: "Home API" }));
    }

    // GET /about
    else if (req.method === "GET" && req.url === "/about") {
        res.end(JSON.stringify({ message: "About API" }));
    }

    //Get /users
    else if(req.method === "GET" && req.url === "/users"){

        let users = [
            { id: 1, name: "Arsha" },
            { id: 2, name: "John" }
        ];

        res.end(JSON.stringify(users));
    }

    // GET /products
    else if (req.method === "GET" && req.url === "/products") {
        const products = [
            { id: 1, name: "Laptop" },
            { id: 2, name: "Phone" }
        ];
        res.end(JSON.stringify(products));
    }

     // POST /data
  else if (req.method === "POST" && req.url === "/data") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const parsed = JSON.parse(body);
      res.end(JSON.stringify({ received: parsed }));
    });
  }

    // DELETE /user
    else if (req.method === "DELETE" && req.url === "/user") {
        res.end(JSON.stringify({ message: "User deleted" }));
    }

    // 404
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Route not found" }));
    }
});


server.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000");
});