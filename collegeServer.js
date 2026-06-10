import express, { urlencoded } from "express";
const app = express();

//Dotenv
import dotenv from "dotenv";
dotenv.config();

//Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

//DataBase Connection
import { collegeConnectDB } from "./config/collegeDB.js";
collegeConnectDB();

//Routes
import { collegeRoutes } from "./routes/college.routes.js";
app.use(collegeRoutes);

//Server
const serverPort = process.env.CollegePort || 3600;
app.listen(serverPort, () => {
  console.log(`College Server Connected to Port ${serverPort}`);
});
