import mongoose from "mongoose";

//Schema
const ApiSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  emai: String,
  phoneNumber: String,
  gender: String,
  profilePic: String,
});

export const ApiStudent = mongoose.model("apistudent", ApiSchema);
export default ApiStudent;
