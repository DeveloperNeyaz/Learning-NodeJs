import express from "express";
const app = express();

//DotEnv
import dotenv from "dotenv";
dotenv.config();

import session from "express-session";
import cookieParser from "cookie-parser";

//Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); // form data
app.use(cookieParser());
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
  }),
);

//DB Connection
import { FrontEndDB } from "./config/FrontEnd-Api-DB.js";
FrontEndDB();

//Routes Server
import { FrontEndRoutes } from "./routes/FrontEndApi.routes.js";
app.use(FrontEndRoutes);

//Server
const FrontPort = process.env.ApiPORT || 3800;
app.listen(FrontPort, () => {
  console.log(`Front End Api Server Connected to Port ${FrontPort}`);
});
