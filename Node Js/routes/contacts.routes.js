//Import
import express from "express";
const router = express.Router();

import{
    homePage,
    showContact,
    addContactPage,
    addContact,
    updateContactPage,
    updateContact,
    deleteContact
} from "../controller/contacts.controller.js"
//Routes

router.get('/home',homePage);
router.get('/show-contact/:id',showContact);
router.get('/contact-page',addContactPage );
router.post('/add-contact',addContact);
router.get('/update-page/:id',updateContactPage);
router.post('/update-contact/:id',updateContact);
router.get('/delete-contact/:id',deleteContact);


//Export

export default router