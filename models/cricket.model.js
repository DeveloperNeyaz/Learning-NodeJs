import mongoose from "mongoose";

//Create Schema

const criSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: String,
  matches: String,
  state: String,
});

//Model
const cricket11 = mongoose.model("cricket", criSchema);
export default cricket11;
