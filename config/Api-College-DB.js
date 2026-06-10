import mongoose from "mongoose";

export const ApiCollegeDB = () => {
  mongoose.connect(process.env.ApiDB).then(() => {
    console.log("Api College DB Conected");
  });
};
