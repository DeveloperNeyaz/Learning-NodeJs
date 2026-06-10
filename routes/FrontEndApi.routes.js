import express from "express";
const router = express.Router();

import { isLogin } from "../middleware/FrontEnd-Auth.js";
import { FrontEndValidation } from "../middleware/FrontEnd-Validation.js";
import { FileUpload } from "../middleware/FrontEnd-File.js";
import { csrfProtection } from "../middleware/FrontEnd-Csrf.js";

import {
  RegisterPage,
  LoginPage,
  register,
  login,
  logout,
  ProfilePage,
  AddProfile,
  ListPage,
  editPage,
  update,
  delit,
} from "../controller/FronEnd-Api.controller.js";

//Routes
router.get("/register-page", RegisterPage);
router.get("/login-page", LoginPage);
router.post("/register-submit", register);
router.post("/login-submit", login);
router.get("/logout", logout);
router.get("/profile-page", isLogin, csrfProtection, ProfilePage);
router.post(
  "/add-profile",
  FileUpload.single("profilePic"),
  csrfProtection,
  FrontEndValidation,
  AddProfile,
);
router.get("/list-page", isLogin, ListPage);
router.get("/edit-page/:id", isLogin, editPage);
router.post("/update-info/:id", update);
router.get("/delit-info/:id", delit);
//Export
export const FrontEndRoutes = router;
