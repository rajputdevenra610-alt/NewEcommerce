

const mongoose  = require("mongoose")


const userSchema= new mongoose.Schema({
    name:String,
    email:{
        type: String,
        unique:true,
        required:true
    },
    password:String ,
    googleId:String,
    profilepic :String,
    role:String  ,
   otpHash: String,
   otpExpires: Date,
   otpAttempts: { type: Number, default: 0 },
   otpLastSentAt: Date,
   isVerified: { type: Boolean, default: false }

},{
         timestamps:true
})


const userModel= mongoose.model("user" , userSchema)

module.exports=userModel