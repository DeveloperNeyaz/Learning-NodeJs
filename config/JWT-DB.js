import mongoose from "mongoose";

export const JwtDbConnect = () => {
  mongoose.connect(process.env.JwtDB).then(() => {
    console.log("JWT DB Connected");
  });
};
