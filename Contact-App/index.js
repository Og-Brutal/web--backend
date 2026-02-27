import connectDB from "./config/db.config.js"
import express from 'express'
import ContactRoutes from "./routes/contacts.route.js"
import dotenv from "dotenv"
dotenv.config()

const server=express()

connectDB()



// MIDDDLE WARES;
server.set("view engine","ejs")
server.use(express.urlencoded({ extended: false }));
server.use(express.static("public"));


// Routes
server.use('/',ContactRoutes)



server.listen(process.env.PORT,()=>{
    console.log("Server Started Running Successfully")
}) 
