import {model} from "mongoose"
import positionSchema from "../schema/positions.js"

const positionModel= new model("position",positionSchema)

export default positionModel;
