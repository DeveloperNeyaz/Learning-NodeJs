import mongoose from "mongoose"

//DataBase Connection
export const connectDb = () => {
    mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("User DataBase Connected"));
}