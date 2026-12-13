const express = require("express");
const app = express();
const users = require("./routes/user.js");
const session = require("express-session");

app.use(session({
    secret : "mysecretstring",
    resave : false,
    saveUninitialized : true,
})
);

app.get("/reqcount",(req,res) => {
    if(req.session.count) {
        req.session.count++;
    }
    else {
        req.session.count = 1;
    }
    res.send(`You sent a message ${req.session.count} times`);
})

app.get("/test",(req,res) => {
    res.send("test success");
});

app.listen(3000,() => {
    console.log("Sever is listenign to 3000");
});

// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookie",(req,res) => {
//     res.cookie("color","red",{signed:true});
//     res.send("done!");
// });

// app.get("/verify",(req,res) => {
//     console.log(req.signedCookies);
//     res.send("verified");
// });

// app.get("/getcookies",(req,res) =>{
//     res.cookie("greet" ,"hello");
//     res.cookie("name","Hars");
//     res.send("Sent u cookies");
// })

// app.get("/",(req,res) => {
//     console.dir(req.cookies);
//     res.send("i i am root")
// });


// app.use("/users",users);