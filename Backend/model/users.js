import {model} from "mongoose"
import userSchema from "../schema/users.js"

const usersModel= new model("user",userSchema)

export default usersModel;