import { model } from "mongoose";
import holdingSchema from "../schema/holdings.js";


const holdingModel= new model("holding",holdingSchema);
export default holdingModel;