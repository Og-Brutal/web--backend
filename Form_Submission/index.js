const serverHood=require('express')

const server=serverHood()
server.set("view engine","ejs")
server.use(serverHood.urlencoded({ extended: false }));


server.get('/',(req,res)=>{
    res.render('form',{message:null})
})

server.post('/submit',(req,res)=>{
    res.render('form',{message:`Happy journey ${req.body.name}-${req.body.rollNo}`})
})


server.listen(3000,()=>{
    console.log("Server Started Running Successfully")
}) 