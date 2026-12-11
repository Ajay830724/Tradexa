import { model } from "mongoose";
import orderSchema from "../schema/orders.js";

const orderModel= new model("order", orderSchema);

export default orderModel;