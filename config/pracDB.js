import mongoose from "mongoose";

//Database Connection
export const pracDB = () => {
  mongoose.connect(process.env.PracDB).then(() => {
    console.log("Practice Database Connected");
  });
};
