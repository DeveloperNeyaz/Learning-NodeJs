import express from "express";
const app = express();

//dotenv
import dotenv from "dotenv";
dotenv.config();

//Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); //form data

//DB Connection
import { MailerDB } from "./config/Mailer-DB.js";
MailerDB();

//Routes
import { MailerRoutes } from "./routes/Mailer.routes.js";
app.use(MailerRoutes);

//Server
const Port = process.env.MailerPort || 4100;
app.listen(Port, () => {
  console.log(`Mailer Server Connected To Port ${Port}`);
});
