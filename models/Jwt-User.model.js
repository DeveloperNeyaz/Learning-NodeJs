import mongoose from "mongoose";

//Schema
const JwtUserSchema = new mongoose.Schema({
  UserName: String,
  UserEmail: String,
  UserPhoneNo: String,
  UserCity: String,
});

//model
export const JwtUser = mongoose.model("jwt-user", JwtUserSchema);
export default JwtUser;
