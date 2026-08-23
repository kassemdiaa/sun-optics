const mongoose = require("mongoose")
const userSchema=new mongoose.Schema({
    name:{
        type : String,
        required : true
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    password:{
        type : String,
        required : true
    },
    role:{
        type : String,
        enum :["admin","customer"],
        default : "customer"
    },
    address: {
        street: { type: String, trim: true },
        city: { type: String, trim: true },
        state: { type: String, trim: true },
        postalCode: { type: String, trim: true },
        country: { type: String, trim: true }
    },
    phoneNumber: {
        type: String,
        trim: true
    },
    isBlocked:{
        type: Boolean,
        default: false
    },
    isVerified:{
        type: Boolean,
        default: false
    },
}
)
module.exports=mongoose.model("user",userSchema)