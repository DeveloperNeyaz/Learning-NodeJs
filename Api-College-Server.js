import express from "express";
const app = express();

//dotenv
import dotenv from "dotenv";
dotenv.config();

//Middleware
app.use(express.urlencoded({ extended: true })); //for the form data
app.use(express.json());

//DB COnnection
import { ApiCollegeDB } from "./config/Api-College-DB.js";
ApiCollegeDB();

//Routes
import { ApiCollegeRoutes } from "./routes/ApiCollege.routes.js";
app.use(ApiCollegeRoutes);

//Server
const portt = process.env.ApiPORT || 3800;
app.listen(portt, () => {
  console.log(`Server Connected Port No : ${portt}`);
});
