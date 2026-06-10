import mongoose from "mongoose";

//Schema
const PracSchema = new mongoose.Schema({
  UseremailID: {
    type: String,
    require: true,
    unique: true,
  },

  userPassword: {
    type: String,
    require: true,
  },
});

export const Practice = mongoose.model("allTopics", PracSchema);
export default Practice;
