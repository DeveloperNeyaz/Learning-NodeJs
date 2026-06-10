import express from "express"
const router = express.Router();

import {
    homePage,
    Submit,
    SelecList,
    changeDetails,
    updateDetails,
    deleteProfile
} from "../controller/selection.controller.js"


//Routes
router.get('/home-page', homePage);
router.post('/submit-form', Submit);
router.get('/selc-lis', SelecList);
router.get('/edit-details/:id', changeDetails);
router.post('/update-details/:id', updateDetails);
router.get('/delete-profile/:id', deleteProfile);



//Export
export default router