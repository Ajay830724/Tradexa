// import { holdings } from "../data/data";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Orders(){

    const [allOrders, setAllOrders]= useState([]);

    useEffect(()=>{
            const fetchOrders= async()=>{
                try{
                    const response= await axios.get("http://localhost:3000/allOrders",{ withCredentials: true })
                    // console.log(response.data);
                    setAllOrders(response.data?.allOrders);
                }
                catch(err){
                    console.log(`Your backend msg: ${err.response?.data?.message}`);
                    console.log(`Error is: ${err.message}`);
                }
            }
            fetchOrders();
        },[])


    return (
        <div className=" holdings p-3">
            <h1>Orders {allOrders.length}</h1>

            <table className="holding-table">
                <thead>
                    <tr style={{fontSize:"13px"}}>
                        <td className="text-muted px-3">Name</td>
                        <td className="text-muted px-3">Qty.</td>
                        <td className="text-muted px-3">Price</td>
                        <td className="text-muted px-3">Mode</td>
                    </tr>
                </thead>
                <tbody>
                    { allOrders.map((stock, idx)=>{                    
                        return (
                        <tr className="" key={idx}>
                            <td className=" px-3 ">{stock.name}</td>
                            <td className=" px-3 ">{stock.qty}</td>
                            <td className=" px-3 ">{stock.price.toFixed(2)}</td>
                            <td className=" px-3 ">{stock.mode}</td>                       
                        </tr>
                        )
                        })
                    }
                </tbody>
                
            </table>
        </div>
    )
}