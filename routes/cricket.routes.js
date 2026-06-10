import express from "express";
const router = express.Router();

import {
  cricHome,
  cricSubmit,
  cricList,
  cricEdit,
  cricUpdate,
  cricDelete,
} from "../controller/cricket.controller.js";

//Routes
router.get("/cric-home", cricHome);
router.post("/cric-form", cricSubmit);
router.get("/cric-list", cricList);
router.get("/cric-edit/:id", cricEdit);
router.post("/cric-update/:id", cricUpdate);
router.get("/cric-delete/:id", cricDelete);

///Named rote Export
export const cricketRoutes = router;

//Default route
// export default router;
