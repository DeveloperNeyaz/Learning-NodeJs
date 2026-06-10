import mongoose from "mongoose";

//DataBase Connection
export const connectDb = () => {
    mongoose.connect(process.env.MONGO_ABC)
    .then(() => {
        console.log("Selection Database Connected");
    });
}