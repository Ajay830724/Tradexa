import dotenv from "dotenv"
import express from "express"
import mongoose from "mongoose";
import cors from "cors"

import holdingModel from "./model/holdings.js";
import positionModel from "./model/positions.js";
import orderModel from "./model/orders.js";
import usersModel from "./model/users.js";
import session from "express-session";
import cookieParser from "cookie-parser";

// import { authenticate, isLoggedIn } from "./authentication.js";
import isAuthenticated from "./middleware.js";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

dotenv.config();
const app= express();


// app.use(cors());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())


app.use( session({
  secret: 'My Super Secrate',
  resave: false,
  saveUninitialized: true,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: true,
        sameSite: "none"
    }
}));

app.use(passport.initialize());
app.use(passport.session());


// use static authenticate method of model in LocalStrategy
passport.use(new LocalStrategy(usersModel.authenticate()));

// use static serialize and deserialize of model for passport session support
passport.serializeUser(usersModel.serializeUser()); // add usere info in session when login 
passport.deserializeUser(usersModel.deserializeUser()); // remove usere info in session when logout 


const port= process.env.PORT || 3002
const uri= process.env.MONGOOSE_URL


app.get("/isLoggedIn", (req, res) => {
    res.status(200).json({
        isLoggedIn: req.isAuthenticated()
    });
});


app.post("/registerUser", async (req, res) => {
    try {
        const { name, email, pass } = req.body;

        const newUser = new usersModel({
            username: name,
            email
        });

        const registeredUser = await usersModel.register(newUser, pass);

        req.login(registeredUser, (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Auto Login Failed"
                });
            }

            res.status(200).json({
                message: "Registered Successfully",
                user: registeredUser.username
            });
        });

    } catch (error) {
        res.status(500).json({
            message: "Not Registered!",
            error: error.message
        });
    }
});


app.post("/loginUser", passport.authenticate("local"), (req, res) => {  // it auto call to req.login()
    res.status(200).json({
        message: "Login Successfully"
    });
});


app.post("/logout", (req, res) => {
    req.logout((err) => {
        if(err){
            res.status(400).json({
                message: "Does not Logout!"
            });
        }
        res.clearCookie("connect.sid");
        res.status(200).json({
            message: "Logout Successfully"
        });
    });
});


app.get("/allHoldings",isAuthenticated, async (req, res) => {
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


app.get("/allPositions",isAuthenticated, async (req,res)=>{
    try{
        const allPositions= await positionModel.find({});
        // res.cookie("Made-In","India")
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

app.get("/allOrders",isAuthenticated,async (req,res)=>{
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


app.post("/allOrders", isAuthenticated, async(req,res)=>{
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


// app.listen(port, ()=>{
//     console.log(`app listen on port ${port}`);
//     mongoose.connect(uri);
//     console.log("Mongoose Connection Build Successully");
// })

mongoose.connect(uri)
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(port, () => {
        console.log(`App listen on port ${port}`);
    });
})
.catch((error) => {
    console.log("MongoDB Connection Failed:", error);
});

