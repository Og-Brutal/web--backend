import express from 'express'
import {getContacts, addContactPage,addContact,updateContactPage,updateContact,showContact,deleteContact} from "../controller/contact.controller.js"

const router=express.Router()

// ROUTES;
router.get('/',getContacts)

router.get('/add-contact',addContactPage)

router.post('/add-contact',addContact)

router.get('/update-contact/:id',updateContactPage)

router.post('/update-contact/:id',updateContact)

router.get('/show-contact/:id',showContact)

router.get('/delete-contact/:id',deleteContact)

export default router