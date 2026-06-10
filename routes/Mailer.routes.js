import express from "express";
const router = express.Router();

import { mailPage, sendEmail } from "../controller/Mailer.controller.js";

//routes
router.get("/", mailPage);
router.post("/send-email", sendEmail);

//Export
export const MailerRoutes = router;
