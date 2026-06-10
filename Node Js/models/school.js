const mongoose = require("mongoose");

const schoolSchema = mongoose.Schema({
    first_name:{
        type: String
    },
    last_name:{
        type: String
    },
    father_name:{
        type: String
    },
    mother_name:{
        type: String
    },
    previous_class:{
        type: String
    },
    roll_number:{
        type: String
    },
    passing_year:{
        type: String
    },
    board:{
        type: String
    },
    sub:{
        type: String
    }

});

const school = mongoose.model("School", schoolSchema);

module.exports = school;