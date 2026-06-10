import express from "express";
const router = express.Router();

import { ApiFileUpload } from "../middleware/ApiFile.js";

import {
  getStudent,
  getSingleStudent,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controller/ApiStudent.Controller.js";

//Routes
router.get("/get-student", getStudent);
router.get("/get-single-student/:id", getSingleStudent);
router.post("/add-new-student", ApiFileUpload.single("profilePic"), addStudent);
router.put(
  "/update-student/:id",
  ApiFileUpload.single("profilePic"),
  updateStudent,
);
router.delete("/delet-student/:id", deleteStudent);
//export
export const ApiStudentRoutes = router;
