import mongoose from "mongoose";

//Schema
const interviewSchema = new mongoose.Schema({
    fullName:String,
    email:String,
    position:String
    
});

//Model
const Interview = mongoose.model("Interview", interviewSchema);
export default Interview