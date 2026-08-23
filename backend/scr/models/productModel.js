const mongoose = require("mongoose")
const productSchema=new mongoose.Schema({
    name:{
        type : String,
        required : true
    },
    description:{
        type : String,
        required : true,
    },
    price:{
        type : Number,
        required : true
    },
    stockQuntity:{
        type : Number,
        
    },
    image:{
        type : String,
        required : true
    },
    category:{
        type : String,
        required : true
    },
    brand:{
        type : String,
        default:""
    },
}
)
module.exports=mongoose.model("product",productSchema)