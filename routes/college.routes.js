import express from "express";
const router = express.Router();

import { collegeValidate } from "../middleware/collegeValidator.js";
import { upload1 } from "../middleware/collegeFile.js";

import {
  colegeHome,
  programPage,
  applyProgramPage,
  applyProgram,
  collegeList,
  collegeEdit,
  collegeUpdate,
  collegeDelete,
} from "../controller/college.controller.js";

//Routes
router.get("/college-home-Page", colegeHome);
router.get("/program-page", programPage);
router.get("/apply-program-page", applyProgramPage);
router.post(
  "/apply-program",
  collegeValidate,
  upload1.single("file"),
  applyProgram,
);
router.get("/college-list", collegeList);
router.get("/edit-page/:id", collegeEdit);
router.post("/update-info/:id", collegeUpdate);
router.get("/delete-info/:id", collegeDelete);

//Export routes
export const collegeRoutes = router;
