import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();


import ContactRoutes from "./routes/contacts.routes.js"
import {connectDb} from "./config/database.js"

// DATA BASE Connection
connectDb();

//Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: false})); //accept form data
app.use(express.static('Public'));


const PORT = process.env.PORT
//Routes
app.use(ContactRoutes);


//SERVER 

app.listen(PORT, () => {
    console.log(`Server Connected to the Crud Operation ${PORT}`);
});


