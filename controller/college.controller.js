import College from "../models/college.model.js";
import mongoose from "mongoose";

import { validationResult } from "express-validator";

//Function
export const colegeHome = (req, res) => {
  res.render("college/college-home-page");
};

export const programPage = (req, res) => {
  res.render("college/program-page");
};

export const applyProgramPage = (req, res) => {
  res.render("college/apply-program", { oldData: {}, errors: {} });
};

export const applyProgram = async (req, res) => {
  try {
    // validation error
    const vali = validationResult(req);
    if (!vali.isEmpty()) {
      const errorObj = {};

      vali.array().forEach((err) => {
        errorObj[err.path] = err.msg;
      });

      return res.render("college/apply-program", {
        errors: errorObj,
        oldData: req.body,
      });
    }

    await College.create(req.body);
    res.redirect("/college-list");
  } catch (error) {
    console.log(error);
  }
};

export const collegeList = async (req, res) => {
  try {
    //Step 1 - Get page & limit
    const page = parseInt(req.query.page) || 1; //current page
    const limit = 2; //item per page

    //Step 2 - Calculate Skip
    const skip = (page - 1) * limit;

    //Step 3 - Fetch Data
    const listt = await College.find().skip(skip).limit(limit);

    //Total Document
    const totalDocs = await College.countDocuments();

    //Total Page
    const totalPages = Math.ceil(totalDocs / limit);

    //Extra Info
    const hasPrevPage = page > 1;
    const hasNextPage = page < totalPages;

    res.render("college/college-list", {
      list1: listt,
      totalDocs,
      totalPages,
      currentPage: page,
      limit,
      hasPrevPage,
      hasNextPage,
      prevPage: page - 1,
      nextPage: page + 1,
    });
  } catch (error) {
    console.error(error);
  }
};

export const collegeEdit = async (req, res) => {
  try {
    const ediit = await College.findById(req.params.id);
    res.render("college/college-edit", { ediit1: ediit });
  } catch (error) {
    console.log(error);
  }
};

export const collegeUpdate = async (req, res) => {
  try {
    const updet = await College.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/college-list");
  } catch (error) {
    console.log(error);
  }
};

export const collegeDelete = async (req, res) => {
  try {
    const delet = await College.findByIdAndDelete(req.params.id);
    res.redirect("/college-list");
  } catch (error) {
    console.log(error);
  }
};
