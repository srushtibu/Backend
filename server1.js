const express = require("express");
let server = express();

server.get("/", (req, res) => {
    res.json("Hello world");
})
server.get("/health", (req, res) => {
    res.json("OK,Server is up and running");
})

server.get("/page",(request,response)=>{
    response.sendFile("./index.html",{root:__dirname});
});
server.get("/top",(request,response)=>{
    response.sendFile("./top.html",{root:__dirname});
});
server.get("/AirPods",(request,response)=>{
    response.sendFile("./AirPods.html",{root:__dirname});
});
server.get("/watch",(request,response)=>{
    response.sendFile("./watch.html",{root:__dirname});
});
server.get("/jeans",(request,response)=>{
    response.sendFile("./jeans.html",{root:__dirname});
});
server.get("/shoes",(request,response)=>{
    response.sendFile("./shoes.html",{root:__dirname});
});
server.get("/page",(request,response)=>{
    response.sendFile("./index.html",{root:__dirname});
});

server.listen(4000, () => {
    console.log("Server is running on port 4000");
})