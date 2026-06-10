import express from "express"
const router = express.Router();

import{
    homePage,
    submitForm,
    userList,
    userEdit,
    userUpdate,
    userDelete
} from "../controller/users.controller.js"


//Routes
router.get('/user-home-page',homePage);
router.post('/form-submit', submitForm);
router.get('/user-list',userList);
router.get('/user-edit/:id',userEdit);
router.post('/user-update/:id',userUpdate);
router.get('/user-dalete/:id', userDelete);

//Export
export default router