import mongoose from "mongoose";

//DB Connection
export const connect11 = () => {
  mongoose
    .connect("mongodb://localhost:27017/cricket_DataBase")
    .then(() => console.log("Cricket DB Connected"));
};
