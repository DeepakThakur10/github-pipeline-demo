const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("CI/CD Pipeline Working");
});

app.get("/ayush",(req,res) =>{
    res.send("Ayush Singh From Jharkhand");
})

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});