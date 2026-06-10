import mongoose from "mongoose"

//Schema

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    subject:String,
    message:String

})

//Model

const User = mongoose.model("User", userSchema);
export default User