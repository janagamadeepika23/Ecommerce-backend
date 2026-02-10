import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
    company:{
        type:String,
        requried:true
    },
    model:{
        type:String,
        requried:true
    },
    price:{
        type:Number,
        requried:true

    },
    brand:{
        type:String,
        requried:true
    },
    description:{
        type:String,
        requried:true
    },
    image:{
         type:String,
        requried:true
    },
    category:{
         type:String,
        requried:true
    }
})
const productmodel=mongoose.model('productcollection',productSchema);
export default productmodel;