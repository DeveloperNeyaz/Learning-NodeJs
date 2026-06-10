import mongoose from "mongoose";

//DataBase Connection
export const connectDB = () =>{
    mongoose.connect(process.env.MONGO_DB)
    .then(() => console.log("Interview DataBase Connected"));
}