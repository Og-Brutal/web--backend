
import express from "express";
import multer from "multer";
import path from "path"

const app=express()

app.use(express.urlencoded({extended:false}))
app.set("view engine","ejs")
app.use(express.static("public"))


app.get("/",(req,res)=>{
    res.render("form",{fileError:null,file2Error:null})
})



let storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./uploads")
    },
    filename:(req,file,cb)=>{
        const filename=Date.now() +path.extname(file.originalname)
        cb(null,filename)
    }
})

let limit={
    filesize:1024*1024*3
}

let fileFilter=(req,file,cb)=>{
    if(file.fieldname==='file'){
        console.log(" for inputing images")
        if(file.mimetype=="image/png"){
            cb(null,true)
        }
        else{
            cb(new Error("1file ectension is not allowed !"),false)
        }
    }
    else if(file.fieldname=="file2"){
        console.log(" for inputing zip")
        if(file.mimetype=="application/zip"){
            cb(null,true)
        }
        else{
            cb(new Error("2file ectension is not allowed !"),false)
        }
    }
    else{
        console.log("unwexpexected")
          cb(new Error("unexpexted field name"),false)
    }
}

const upload=multer(
    {
        storage,
        limit,
        fileFilter
    }
)
app.post("/upload",upload.fields([{name:"file", maxCount:2},{name:"file2",maxCount:3}]),(req,res)=>{
        res.send(req.files)
})
app.use((err,req,res,next)=>{
    let fileError=""
    let file2Error=""
    if(err.message.startsWith("1")){
        fileError=err.message
    }
    else{
        file2Error=err.message
    }
    console.log(fileError,file2Error)
    res.status(400).render("form",{fileError,file2Error})
})
app.listen(3000,()=>{
    console.log("Server Started Running Successfully at port:3000")
})


