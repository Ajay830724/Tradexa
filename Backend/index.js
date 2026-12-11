import dotenv from "dotenv"
import express from "express"
import mongoose from "mongoose";
import cors from "cors"
// import {holdings, positions} from "./data.js"

import holdingModel from "./model/holdings.js";
import positionModel from "./model/positions.js";
import orderModel from "./model/orders.js";



dotenv.config();
const app= express();

// app.use(bodyParser.json());
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

const port= process.env.PORT || 3002
const uri= process.env.MONGOOSE_URL



app.get("/allHoldings", async (req, res) => {
    try {
        const allHoldings = await holdingModel.find({});
        res.status(200).json({
            message: "Success",
            allHoldings: allHoldings
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch holdings data",
            error: error.message
        });
    }
});


app.get("/allPositions", async (req,res)=>{
    try{
        const allPositions= await positionModel.find({});
        res.status(200).json({
            message:"Success",
            allPositions: allPositions
        })
    }
    catch(error){
        res.status(500).json({
            message: "Faild to fetch positions data",
            error: error.message
        })
    }
})

app.get("/allOrders", async (req,res)=>{
    try{
        const allOrders= await orderModel.find({});
        res.status(200).json({
            message:"Success",
            allOrders: allOrders
        })
    }
    catch(error){
        res.status(500).json({
            message: "Faild to fetch Order data",
            error: error.message
        })
    }
})


app.post("/allOrders", async(req,res)=>{
    try{
        const {qty, price,name, mode }= req.body;
        if( qty && price && name && mode ){
           const newOrder= new orderModel({ name,qty,price,mode });
           await newOrder.save();

            // console.log(req.body);
           res.status(200).json({
               message:"Order Data Successully Submited in DB"
           });  
        }else{
            res.status(400).json({
                message:"Plese provide all required fields"
            });  

        }
    }catch(error){
        res.status(500).json({
            message:"allOrders Data Not Submited in DB",
            error: error.message
        });        
    }

})


// app.get("/dummyHolding", async (req, res) => {
//     holdings.forEach((items)=>{
//         const newItems= new holdingModel(items);
//         newItems.save()
//     })
//     res.send("done");
// });

// app.get("/dummyPositions", async(req,res)=>{
//     positions.map((items)=>{
//         const newItems= new positionModel(items);
//         newItems.save()
//     })
//     res.send("done");
// })


app.listen(port, ()=>{
    console.log(`app listen on port ${port}`);
    mongoose.connect(uri);
    console.log("Mongoose Connection Build Successully");
})
