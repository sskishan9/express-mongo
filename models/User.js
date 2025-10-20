const mongoose = require("mongoose");

const userschema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"],
    },
    email:{
        type:String,
        required:[true,"Email is Required"],
    },
    password:{
        type:String,
        required:[true,"Password is Required"],
        minlength:[3,"Minimum 3 characters were required"],
        maxlength:[10,"Maximum 10 characters were allowed"]
    },
},{ timestamps: true });

const User = mongoose.model("User",userschema);

module.exports=User;

