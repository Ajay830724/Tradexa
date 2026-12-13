import Topbar from "./Topbar";
import Dashboard from "./Dashboard";

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

import {AuthContext } from "./WatchList/Context"

export default function Home(){

    const [isLoggedIn, setIsLoggedIn] = useState(false); 
    
     useEffect(() => {
        axios.get("https://tradexa1.onrender.com/isLoggedIn", {withCredentials: true})
        .then((res) => {
            console.log(`home.js me : ${res.data.isLoggedIn}`)
            setIsLoggedIn(res.data.isLoggedIn);
        })
        .catch((error) => {
            console.log("Error is : ",error);
        });
    }, []);

    return (        
        <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
            <div>
                <Topbar/>
                <Dashboard/>
            </div>
        </AuthContext.Provider>
    )
}