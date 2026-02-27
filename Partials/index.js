const serverHood=require('express')

const server=serverHood()


server.set("view engine","ejs")





server.get('/',(req,res)=>{
    res.render("home")
})
server.get('/about',(req,res)=>{
    res.render("about")
})


server.listen(3000,()=>{
    console.log("Server Started Running Successfully")
})
