import express from "express"
import router from "./routes/exampleroutes.route.js"
const app=express()

// one of middle ware
app.use(express.static("public"))

app.set("view engine","ejs")


//practicing MIDDLE WARE application middle wares

const firstMiddleWare=(req,res,next)=>{
    console.log("in middle ware one")
    next()
}

const secondMiddleWare=(req,res,next)=>{
    console.log("in middle ware two")
    next()
}
app.use("/real",firstMiddleWare)


app.get('/real',(req,res)=>{
    res.send("<h1>Home Page</h1>")
})

app.get('/real/about',(req,res)=>{
    res.send("<h1>About Page</h1>")
})
app.use('/test',router)

app.use((req,res)=>{
    res.render("404",{message:"404 error"})
})

// it will run whenever a server error occured in any middle ware or route above it you can also call it from any middle ware and route using next(err) make err=new Error() err.some make proper object and then send using next()
app.use((err,req,res,next)=>{
    console.log("from error handler route")
    console.error(err)
    res.render("500",{message:"500 error"})
    
})


app.listen(3000,()=>{
    console.log("Server Started Running Successfully")
})