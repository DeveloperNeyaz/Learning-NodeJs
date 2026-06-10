import express from "express"
const router = express.Router();


import{
    interHomePage,
    formSubmit,
    InterList,
    InterEdit,
    InterUpdate,
    InterDelete
} from "../controller/interview.controller.js"


//Routes
router.get('/InterHomePage', interHomePage)
router.post('/formSubmit', formSubmit);
router.get('/List', InterList);
router.get('/edit/:id', InterEdit);
router.post('/updateInter/:id',InterUpdate);
router.get('/deletrData/:id',InterDelete);






//Export
export default router