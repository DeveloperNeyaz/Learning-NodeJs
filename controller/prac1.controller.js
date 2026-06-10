import Prac1Authen from "../models/prac1.model.js";
import AddBook from "../models/prac1AddBook.model.js";

import bcrypt from "bcryptjs";
import session from "express-session";

import { validationResult } from "express-validator";

//FUnction
export const registerPage = (req, res) => {
  res.render("Practice1/prac1-registerPage");
};

export const loginPage = (req, res) => {
  res.render("Practice1/prac1-loginPage", { error: 0 });
};

export const homePage = (req, res) => {
  res.render("Practice1/prac1-homePage");
};

//Register
export const registerSubmit = async (req, res) => {
  const { userName, userEmail, userPassword } = req.body;

  //hashPassword
  const hashPassword = await bcrypt.hash(userPassword, 10);
  await Prac1Model.create({
    userName,
    userEmail,
    userPassword: hashPassword,
  });

  res.redirect("/login-page");
};

//Login
export const login = async (req, res) => {
  const { userEmail, userPassword } = req.body;

  const isUser = await Prac1Model.findOne({ userEmail });
  if (!isUser)
    return res.render("Practice1/prac1-loginPage", {
      error: "User Not Found,",
    });

  const isMatch = await bcrypt.compare(userPassword, isUser.userPassword);
  if (!isMatch)
    return res.render("Practice1/prac1-loginPage", {
      error: "Password Not Match",
    });

  req.session.userSession = userEmail;
  res.redirect("/home-page");
};

//Logout

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login-page");
  });
};

//CRUD
export const addBookPage = (req, res) => {
  res.render("Practice1/prac1-addBook", {
    csrfToken: req.csrfToken(),
    error1: {},
    OldData: {},
  });
};

export const addBook = async (req, res) => {
  const error = validationResult(req);

  //Validation Error
  if (!error.isEmpty()) {
    return res.render("Practice1/prac1-addBook", {
      csrfToken: req.csrfToken(),
      error1: error.array(),
      OldData: req.body,
    });
  }

  //Save Data
  await AddBook.create(req.body);
  res.redirect("/book-list");
};

export const bookList = async (req, res) => {
  //Step 1 - get page number & limit
  const page = parseInt(req.query.page) || 1;
  const limit = 3;

  //Step 2 - Calculate
  const skip = (page - 1) * limit;

  //Step 3 - Fetch data
  const list = await AddBook.find().skip(skip).limit(limit);

  //Step 4 - Total Documents
  const totalDocs = await AddBook.countDocuments();

  //Step 5 - Total Page
  const totalPages = Math.ceil(totalDocs / limit);

  //Step 6 - Prev & Next Info
  const hasPrevPage = page < 1;
  const hasNextPage = page > totalPages;

  res.render("Practice1/prac1-bookList", {
    list1: list,
    totalDocs,
    totalPages,
    currentPage: page,
    limit,
    hasPrevPage,
    hasNextPage,
    prevPage: page - 1,
    nextPage: page + 1,
  });
};

export const editBook = async (req, res) => {
  const edit = await AddBook.findById(req.params.id);
  res.render("Practice1/prac1-editBook", { edit1: edit });
};

export const updateBook = async (req, res) => {
  await AddBook.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/book-list");
};

export const deleteBook = async (req, res) => {
  const delit = await AddBook.findByIdAndDelete(req.params.id);
  res.redirect("/book-list");
};
