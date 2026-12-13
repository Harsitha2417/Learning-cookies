const express = require("express");
const app = express();
const users = require("./routes/user.js");

app.get("/",(req,res) => {
    res.send("i i am root")
});

app.use("/users",users);

app.listen(3000,() => {
    console.log("Sever is listenign to 3000");
})