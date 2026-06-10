import mongoose from "mongoose";

//Schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    require: true,
    unique: true,
  },

  password: {
    type: String,
    require: true,
  },
});

export const Authentication = mongoose.model("User", userSchema);
export default Authentication;
