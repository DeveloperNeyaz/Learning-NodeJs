import express from "express"
import dotenv from "dotenv"
dotenv.config();

const app = express();

import UserRoutes from "./routes/user.routes.js"
import {connectDb} from "./config/usersDB.js"

connectDb();

//Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended : true})); //for accept formData
const PORT = process.env.PORT

//Routes
app.use(UserRoutes);

//Server
app.listen(PORT, () => {
    console.log(`Server Connected to User ${PORT}`);
});