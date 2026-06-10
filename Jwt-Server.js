import express from "express";
const app = express();

//helmet
// import helmet from "helmet";
// app.use(helmet());

//dotenv
import dotenv from "dotenv";
dotenv.config();

//Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); //form data

import { JwtAuth } from "./middleware/JwtAuth.js";

//DB Connect
import { JwtDbConnect } from "./config/JWT-DB.js";
JwtDbConnect();

//Routes
import { JwtRoutes } from "./routes/Jwt.routes.js";
app.use(JwtRoutes);
app.use(JwtAuth);

//Server
const Port = process.env.JwtPort || 3900;
app.listen(Port, () => {
  console.log(`JWT Server Connected to Port No ${Port}`);
});
