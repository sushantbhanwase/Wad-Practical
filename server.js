const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.static("public"));

app.get("/products" , (req , res) => {
    fs.readFile("products.json" , "utf8" , (err , data)=>{
        if(err){
            res.send("Error Loading file");
        }
        else{
            res.json(JSON.parse(data));
        }
    });
});

app.listen(3000 , () =>{
    console.log("server running on http://localhost:3000");
});