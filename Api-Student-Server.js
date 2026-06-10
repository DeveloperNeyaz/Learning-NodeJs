import express from "express";
const app = express();

import dotenv from "dotenv";
dotenv.config();

//Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
//Error Handling
app.use((error, req, res, next) => {
  if (error instanceof MulterError) {
    return res.status(400).send(`Image Error: ${error.message} ${error.code}`);
  } else if (error) {
    return res.status(500).send(`Something went wrong: ${error.message}`);
  }
  next9();
});

//DB
import { ApiDB } from "./config/Api-Student-DB.js";
ApiDB();

//Routes
import { ApiStudentRoutes } from "./routes/ApiStudent.routes.js";
app.use("/api/students", ApiStudentRoutes);

//Server
const apiPort = process.env.ApiPORT || 3800;
app.listen(apiPort, () => {
  console.log(`API Port Connected To Port : ${apiPort}`);
});
