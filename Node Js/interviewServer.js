import express from "express"
import dotenv from "dotenv"
dotenv.config();

const app = express();

import InterviewRoutes from "./routes/interview.routes.js"
import {connectDB} from "./config/interviewDB.js"

connectDB();

//Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended : true}));// accept form data
const PORT = process.env.PORT



//Routes
app.use(InterviewRoutes);

//Server
app.listen(PORT, () => {
    console.log(`Server Connected to Interview ${PORT}`);
});