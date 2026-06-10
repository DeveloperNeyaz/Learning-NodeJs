import mongoose from "mongoose";

export const prac1DbConnect = () => {
  mongoose.connect(process.env.PracDB).then(() => {
    console.log("Practice 1 DB Connected");
  });
};
