import mongoose from "mongoose";

export const FrontEndDB = () => {
  mongoose.connect(process.env.ApiDB).then(() => {
    console.log("Fron End DB API Connected");
  });
};
