const mongoose = require("mongoose");

const collegeSchema = mongoose.Schema({
    fullname:{
        type:String
    },
    rollno:{
        type:String
    },
    class:{
        type:String
    },
    section:{
        type:String
    }
});

const college = mongoose.model("College", collegeSchema);

module.exports = college;