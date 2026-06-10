// Package
import mongoose from "mongoose" // New Version
import dotenv from 'dotenv'//dotenv we can keep name whatever we want
dotenv.config()

//Database Connection
export const connectDb = () => {
   mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("Database Connected"));
}

export default connectDb;