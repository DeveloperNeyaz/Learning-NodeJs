import mongoose from "mongoose";

//Schema
const prac1Login = new mongoose.Schema({
  userName: {
    type: String,
    require: true,
  },

  userEmail: {
    type: String,
    require: true,
    unique: true,
  },

  userPassword: {
    type: String,
    require: true,
  },
});

//Export
export const Prac1Model = mongoose.model("prac1Authentication", prac1Login);
export default Prac1Model;
