import express from "express";
const app = express();

//Dotenv
import dotenv from "dotenv";
dotenv.config();

//Midlleware First
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//DB
import { connect11 } from "./config/cricketDB.js";
connect11();

//Routes
import { cricketRoutes } from "./routes/cricket.routes.js";
app.use(cricketRoutes);

//Server
// const PORT = process.env.PORT || 3200;
app.listen(3100, () => {
  console.log("Cricket Server Connected to 3100");
});
