import express from "express";
const app = express();

import session from "express-session";

//Dot env
import dotenv from "dotenv";
dotenv.config();

//Middleware first
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: "secretKey",
    resave: false,
    saveUninitialized: false,
  }),
);

//2nd DB connection
import { pracDB } from "./config/pracDB.js";
pracDB();

//3rd Routes
import { PracticeRoutes } from "./routes/prac.routes.js";
app.use(PracticeRoutes);

//Server
const prac_Port = process.env.PracPort || 3700;
app.listen(prac_Port, () => {
  console.log(`Practice Server Connected to Port : ${prac_Port}`);
});
