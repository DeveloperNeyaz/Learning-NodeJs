import mongoose from "mongoose";

const addMemberSchema = new mongoose.Schema({
  name: String,
  fatherName: String,
  city: String,
  class: String,
  course: String,
  photo: String,
});

export const AddMemebr = mongoose.model("addMemeber", addMemberSchema);
export default AddMemebr;
