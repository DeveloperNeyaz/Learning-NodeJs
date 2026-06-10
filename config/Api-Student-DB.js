import mongoose from "mongoose";

//DB COnnection
export const ApiDB = () => {
  mongoose.connect(process.env.ApiDB).then(() => {
    console.log("API DB Connected");
  });
};
