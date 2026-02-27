import Contact from '../models/contact.js'
import mongoose from 'mongoose'


async function findContactById(id) {
    return await Contact.findById(id)
}


export async function getContacts(req,res) {

    const {page=1,limit=3}=req.query

    try{
    const contact=await Contact.paginate({},{page:page,limit:limit})
    res.render("home",{
        contactData:contact.docs,
        page:contact.page,
        totalPages:contact.totalPages,
        hasNextPage:contact.hasNextPage,
        hasPrevPage:contact.hasPrevPage,
        nextPage:contact.nextPage,
        prevPage:contact.prevPage,
        limit:contact.limit
    })
    }catch(e){
        res.render("500",{message:e.message})
    }
}

export async function addContactPage(req,res){
    res.render("add-contact",{page:req.query.page})
}

export async function  addContact(req,res){
    try{
        await Contact.insertOne(req.body) 
        res.redirect(`/?page=${req.query.page}`)
    }catch(e){
        res.render("500",{message:e.message})
    }
}

export async function updateContactPage(req,res){
    if(!mongoose.Types.ObjectId.isValid(req.params.id))
    {
       return res.render("404",{message:"invalid id"})
    }
    try{
        const contact=await findContactById(req.params.id)
        if(!contact){
            return res.render("404",{message:"user with specific id not found"})
        }
        res.render("update-contact",{contact})
    }catch(e){
         res.render("500",{message:e.message})
    }
}

export async function  updateContact(req,res){
    try{
        await Contact.updateOne({_id:req.params.id},req.body)
        res.redirect("/") 
    }catch(e){
         res.render("500",{message:e.message})
    }
}

export async function showContact(req,res){
     if(!mongoose.Types.ObjectId.isValid(req.params.id))
    {
       return res.render("404",{message:"invalid id"})
    }
    try{
        const contactData= await findContactById(req.params.id)
         if(!contactData){
            return res.render("404",{message:"user with specific id not found"})
        }
        res.render("show-contact",{contactData})
    }catch(e){
        res.render("500",{message:e.message})
    }
}



export async function  deleteContact(req,res){
    
    if(!mongoose.Types.ObjectId.isValid(req.params.id))
    {
       return res.render("404",{message:"invalid id"})
    }
    try{
        const deleted=await Contact.findByIdAndDelete(req.params.id)
        if(!deleted){
            return res.render("404",{message:"user with specific id not found"})
        }
        
            res.redirect(`/`)
        
    }catch(e){
        res.render("500",{message:e.message})
    }
}
