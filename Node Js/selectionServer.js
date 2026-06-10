import express from "express"
import dotenv from "dotenv"
dotenv.config();

const app = express();

import SelectionRoutes from "./routes/selection.routes.js"
import {connectDb} from "./config/selectionDB.js"
connectDb();

//Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended : true})); //accept form data
const PORT = process.env.PORT


//Routes
app.use(SelectionRoutes);

//Server
app.listen(PORT, () => {
    console.log(`Server Connected to Port ${PORT}`);
});