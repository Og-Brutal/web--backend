
const serverHood=require('express')

const server=serverHood()
server.set("view engine","ejs")


server.get("/",(req,res)=>{
    res.send("<h1>Home Page</h1>")
})
server.get("/about",(req,res)=>{
    const users=[
        {name:"wahab",rollNo:"23f3043"},
        {name:"ahmad",rollNo:"23f3027"}
    ]
    res.render("about",{
        title:"About Page ",
        message:"",
        user:users
    })
})


server.listen(3000,()=>{
    console.log("Server Started Running Successfully at port:3000")
})