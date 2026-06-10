import mongoose from "mongoose"

//Schema 

const SelectionSchema = new mongoose.Schema({
    name:String,
    email:String,
    position:String,
    process:String,
    joiningDate:String
});

//Model

const Selection = mongoose.model("Selection", SelectionSchema);
export default Selection