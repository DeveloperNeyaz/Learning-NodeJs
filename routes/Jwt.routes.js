import express from "express";
const router = express.Router();

import { Limitter } from "../middleware/RateLimit.js";

import {
  registerPage,
  loginPage,
  register,
  login,
  logout,
  AddUser,
  getUser,
  getOneUser,
  updateUser,
  deleteUser,
} from "../controller/JWT.Controller.js";

//Routes
router.get("/register-page", registerPage);
router.get("/login-page", loginPage);
router.post("/register", register);
router.post("/login", Limitter, login);
router.get("/logout", logout);
router.post("/add-user", AddUser);
router.get("/get-user", Limitter, getUser);
router.get("/get-single-user/:id", getOneUser);
router.put("/update-user/:id", updateUser);
router.delete("/delete-user/:id", deleteUser);
//Export
export const JwtRoutes = router;
