import express from "express";
const router = express.Router();

import { prac1Validation } from "../middleware/prac1Validation.js";
import { checkLogin } from "../middleware/prac1Auth.js";

import {
  registerPage,
  loginPage,
  homePage,
  registerSubmit,
  login,
  logout,
  addBookPage,
  addBook,
  bookList,
  editBook,
  updateBook,
  deleteBook,
} from "../controller/prac1.controller.js";

//Routes
router.get("/register-page", registerPage);
router.get("/login-page", loginPage);
router.get("/home-page", checkLogin, homePage);
router.post("/register-submit", registerSubmit);
router.post("/login", login);
router.get("/logout", logout);
router.get("/add-book-page", checkLogin, addBookPage);
router.post("/add-book", prac1Validation, addBook);
router.get("/book-list", checkLogin, bookList);
router.get("/edit-book/:id", editBook);
router.post("/update-book/:id", updateBook);
router.get("/delete-book/:id", deleteBook);
//Export
export const Prac1Routes = router;
