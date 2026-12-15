const express = require("express");
const app = express();
const users = require("./routes/user.js");
const session = require("express-session");
const path = require("path");
const flash = require("connect-flash");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

const sessionOptions = {
    secret :  "mysecretstring",
    resave : false,
    saveUninitialized : true,
};

app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
})


app.get("/register",(req,res) => {
    let {name ="anonymous"} = req.query;
    req.session.name = name;
    if(name == "anonymous")
    {
        req.flash("error","User not registered");
    }
    else
    {
        req.flash("success","User registered successfully");
    }
    res.redirect("/hello");
});

app.get("/hello",(req,res) => {
    // res.send(`hello,${req.session.name}`);
    res.render("page.ejs",{name : req.session.name,msg:req.flash("success")});
});

// app.get("/reqcount",(req,res) => {
//     if(req.session.count) {
//         req.session.count++;
//     }
//     else {
//         req.session.count = 1;
//     }
//     res.send(`You sent a message ${req.session.count} times`);
// })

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