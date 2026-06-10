import express from "express";
const router = express.Router();

import {
  AddCollege,
  getStudent,
  getSingleStu,
  updateSTu,
  deleteColle,
} from "../controller/ApiCollege.controller.js";

//Routes
router.post("/add-college-Stu", AddCollege);
router.get("/get-college-stu", getStudent);
router.get("/get-single-stu/:id", getSingleStu);
router.put("/update-stu/:id", updateSTu);
router.delete("/college-delete/:id", deleteColle);

//Export
export const ApiCollegeRoutes = router;
