import mongoose from "mongoose";

//Schema
const FrontEndAuthSchema = new mongoose.Schema({
  UserEmail: String,
  UserPassword: String,
});

//export
export const FrontEndAuth = mongoose.model(
  "front-end-auth",
  FrontEndAuthSchema,
);
export default FrontEndAuth;
