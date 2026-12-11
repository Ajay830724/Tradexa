import { Schema } from "mongoose";

const orderSchema= new Schema({
    name: String,
    qty: Number,
    price: Number,  
    mode: String
})

export default orderSchema;