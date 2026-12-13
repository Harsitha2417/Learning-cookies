const express = require("express");
const app = express();
const users = require("./routes/user.js");
const cookieParser = require("cookie-parser");

app.use(cookieParser("secretcode"));

app.get("/getsignedcookie",(req,res) => {
    res.cookie("color","red",{signed:true});
    res.send("done!");
});

app.get("/verify",(req,res) => {
    console.log(req.signedCookies);
    res.send("verified");
});

app.get("/getcookies",(req,res) =>{
    res.cookie("greet" ,"hello");
    res.cookie("name","Hars");
    res.send("Sent u cookies");
})

app.get("/",(req,res) => {
    console.dir(req.cookies);
    res.send("i i am root")
});


app.use("/users",users);

app.listen(3000,() => {
    console.log("Sever is listenign to 3000");
})