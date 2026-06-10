import express from "express";
const router = express.Router();

import { checkLogin } from "../middleware/pracAuth.js";
import { AddMemebrValidation } from "../middleware/pracValidation.js";
import { Pracupload } from "../middleware/pracFile.js";

import {
  registerPage,
  loginPage,
  register,
  login,
  homePage,
  logout,
  addMemberPage,
  addMemebr,
  memberList,
  memberEdit,
  memberUpdate,
  memberDelete,
} from "../controller/prac.controller.js";

//Routes
router.get("/register-page", registerPage);
router.get("/login-page", loginPage);
router.get("/home-page", checkLogin, homePage);
router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/add-memebr-page", checkLogin, addMemberPage);
router.post(
  "/add-memebr",
  Pracupload.single("photo"),
  AddMemebrValidation,
  addMemebr,
);
router.get("/member-list", checkLogin, memberList);
router.get("/edit-page/:id", memberEdit);
router.post("/update-member/:id", memberUpdate);
router.get("/delete-member/:id", memberDelete);

//Export
export const PracticeRoutes = router;
