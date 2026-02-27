import express from "express"

const router=express.Router()

router.use((req,res,next)=>{
    console.log("in router elvel middle ware")
    next()
})

router.get('/one',(req,res)=>{
    res.sed("in example route /one route")
})


router.get('/two',(req,res)=>{
    res.send("in example route /two route")
})

export default router