import FrontEndAuth from "../models/FrontEnd-Auth.model.js";
import FrontEndApi from "../models/FrontEnd.model.js";

import bcrypt from "bcryptjs";
import session from "express-session";

import { validationResult } from "express-validator";

//Function
export const RegisterPage = (req, res) => {
  res.render("FrontEnd-Api/RegisterPage");
};

export const LoginPage = (req, res) => {
  res.render("FrontEnd-Api/LoginPage", { error: 0 });
};

//Register
export const register = async (req, res) => {
  const { UserEmail, UserPassword } = req.body;

  //hash Password
  const hashPassword = await bcrypt.hash(UserPassword, 10);
  await FrontEndAuth.create({
    UserEmail,
    UserPassword: hashPassword,
  });

  res.redirect("/login-page");
};

//Login
export const login = async (req, res) => {
  const { UserEmail, UserPassword } = req.body;

  const isUser = await FrontEndAuth.findOne({ UserEmail });
  if (!isUser) {
    return res.render("FrontEnd-Api/LoginPage", {
      error: "User Not Found",
    });
  }

  const isMatch = await bcrypt.compare(UserPassword, isUser.UserPassword);
  if (!isMatch) {
    return res.render("FrontEnd-Api/LoginPage", {
      error: "Password Not Match",
    });
  }

  req.session.FronEndSession = UserEmail;
  res.redirect("/list-page");
};

//Logout
export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login-page");
  });
};

//Crud
export const ProfilePage = (req, res) => {
  res.render("FrontEnd-Api/ProFile-Page", {
    validError1: 0,
    oldData: 0,
    csrfToken: req.csrfToken(),
  });
};

export const AddProfile = async (req, res) => {
  const validError = validationResult(req);
  //Validation Error
  if (!validError.isEmpty()) {
    const errorObj = {};

    validError.array().forEach((err) => {
      errorObj[err.path] = err.msg;
    });
    return res.render("FrontEnd-Api/ProFile-Page", {
      validError1: errorObj,
      oldData: req.body,
    });
  }

  // save data in DB
  await FrontEndApi.create(req.body);
  res.redirect("/list-page");
};

export const ListPage = async (req, res) => {
  //Step 1 - get page no. & limit
  const page = parseInt(req.query.page) || 1;
  const limit = 3;

  //Step - 2 Calculate
  const skip = (page - 1) * limit;

  //Step - 3 Fetch Data
  const list = await FrontEndApi.find().skip(skip).limit(limit);

  //Step - 4 Total Documents
  const totalDocs = await FrontEndApi.countDocuments();

  //Step - 5 Total Pages
  const totalPages = Math.ceil(totalDocs / limit);

  //Step - 6 Prev & Next
  const hasPrevPage = page < 1;
  const hasNextPage = page > totalPages;

  res.render("FrontEnd-Api/ProFile-ListPage", {
    list1: list,
    totalDocs,
    totalPages,
    currentPage: page,
    limit,
    hasPrevPage,
    hasNextPage,
  });
};

export const editPage = async (req, res) => {
  const edit = await FrontEndApi.findById(req.params.id);
  res.render("FrontEnd-Api/EditPage", { edit1: edit });
};

export const update = async (req, res) => {
  await FrontEndApi.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/list-page");
};

export const delit = async (req, res) => {
  const deelit = await FrontEndApi.findByIdAndDelete(req.params.id);
  res.redirect("/list-page");
};
