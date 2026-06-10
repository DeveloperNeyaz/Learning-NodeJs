import mongoose from "mongoose";

//Schema

const JwtSchema = new mongoose.Schema({
  userName: {
    type: String,
    require: true,
    unique: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const JwtAuth = mongoose.model("jwt-auth", JwtSchema);
export default JwtAuth;
