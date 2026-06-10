import Practice from "../models/prac.model.js";
import AddMemebr from "../models/addMember.model.js";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import session from "express-session";

import { validationResult } from "express-validator";

//Function
export const registerPage = (req, res) => {
  res.render("Practice/register-page");
};

export const loginPage = (req, res) => {
  if (req.session.userSe) {
    res.redirect("/home-page");
  } else {
    res.render("Practice/login-page", { error12: 0 });
  }
};

export const homePage = (req, res) => {
  res.render("Practice/home-page");
};

//Register User
export const register = async (req, res) => {
  const { UseremailID, userPassword } = req.body;

  //hash password
  const hashPassword = await bcrypt.hash(userPassword, 10);
  await Practice.create({
    UseremailID,
    userPassword: hashPassword,
  });
  res.redirect("/login-page");
};

//Login User
export const login = async (req, res) => {
  const { UseremailID, userPassword } = req.body;

  const isUser = await Practice.findOne({ UseremailID });
  if (!isUser)
    return res.render("Practice/login-page", {
      error12: "User not found",
    });

  const isMatch = await bcrypt.compare(userPassword, isUser.userPassword);
  if (!isMatch)
    return res.render("Practice/login-page", { error12: "Password not match" });

  req.session.userSe = UseremailID;
  res.redirect("/home-page");
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login-page");
  });
};

//Crud
export const addMemberPage = (req, res) => {
  res.render("Practice/add-member", { error13: 0, oldData: 0 });
};

export const addMemebr = async (req, res) => {
  const error11 = validationResult(req);

  // validation error
  if (!error11.isEmpty()) {
    return res.render("Practice/add-member", {
      error13: error11.array(),
      oldData: req.body,
    });
  }
  // ✅ save data in DB
  await AddMemebr.create(req.body);
  res.redirect("/member-list");
};

export const memberList = async (req, res) => {
  //Step 1 - get page & limit
  const page = parseInt(req.query.page) || 1;
  const limit = 3;

  //Step 2 - Calculate
  const skip = (page - 1) * limit;

  //Step 3 - Fetch data
  const list = await AddMemebr.find().skip(skip).limit(limit);

  //Total Docs
  const totalDocs = await AddMemebr.countDocuments();

  //Total Page
  const totalPages = Math.ceil(totalDocs / limit);

  //Prev or Next info
  const hasPrevPage = page < 1;
  const hasNextPage = page > totalPages;

  res.render("Practice/member-list", {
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

export const memberEdit = async (req, res) => {
  const edit = await AddMemebr.findById(req.params.id);
  res.render("Practice/member-edit-page", { edit1: edit });
};

export const memberUpdate = async (req, res) => {
  await AddMemebr.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/member-list");
};

export const memberDelete = async (req, res) => {
  const delit = await AddMemebr.findByIdAndDelete(req.params.id);
  res.redirect("/member-list");
};
