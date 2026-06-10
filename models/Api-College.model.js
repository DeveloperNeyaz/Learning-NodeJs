import mongoose from "mongoose";

//Schema
const ApiCollegeSchema = mongoose.Schema({
  name: String,
  email: String,
  city: String,
  photo: String,
});

export const ApiCollege = mongoose.model("api-college", ApiCollegeSchema);
export default ApiCollege;
