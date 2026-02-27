const serverHood=require('express')

const server=serverHood()
server.use(serverHood.json()) 

server.get('/',(req,res)=>{
    res.send("welcome to web backend !!!!")
})
server.post('/addUser',(req,res)=>{
    res.json(req.body)
})




server.get('/getsome',(req,res)=>{
    if(req.accepts("html")){
        res.send("<h1>page is responding html</h1>")
    }else if(req.accepts("json")){
    res.send({
        name:"wahab"
    })
    }
})












server.listen(3000,()=>{
    console.log("Server Started Running Successfully")
})