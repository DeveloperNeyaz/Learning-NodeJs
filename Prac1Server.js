import express from "express";
const app = express();

import dotenv from "dotenv";
dotenv.config();

import cookieParser from "cookie-parser";
import session from "express-session";

import { csrfProtection } from "./middleware/prac1Csrf.js";

//Middleware 1st
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: "secret1",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(csrfProtection);

//DB
import { prac1DbConnect } from "./config/prac1DB.js";
prac1DbConnect();

//Routes
import { Prac1Routes } from "./routes/prac1.routes.js";
app.use(Prac1Routes);

//Server
app.listen(4800, () => {
  console.log("Server Practice1 Connected to Port 4800");
});
