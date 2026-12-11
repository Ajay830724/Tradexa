import { watchlist } from "../../data/data"
import { useState } from "react";
import { actionButtons } from "./Context";
import WatchListItem from "./WatchListItem"

import OrderForm from "./OrderForm"



export default function Watchlist() {
    const[isOrderAction, setOrderAction]= useState(false);
    const[orderData, setOrderData]= useState({});   
    const[orderMode, setOrderMode]= useState("");  

    return(
        <actionButtons.Provider value={{ setOrderAction, setOrderData , orderMode, setOrderMode}} >

            <div className="watchlist col-4 mt-2 mb-5 pb-3" >
                <div className="search-box px-3">
                    <input type="text" placeholder="&#x1F50D; search (infy bse, nifty fut, etc)"  style={{width:"80%", border:"none", outline:"none"}}/>
                    <p className="text-muted" style={{display:"inline"}}>{watchlist.length}/50</p>
                </div>
                <div>            
                    <div className=" "> 
                        {watchlist.map((stock, idx,)=>{
                            return <WatchListItem stock={stock} key={idx}/>
                        })}
                    </div>  
                    {/* <div className="my-5">
                        <DoughnutChart data={data} />
                    </div>           */}
                </div>
                {isOrderAction && <OrderForm stock={orderData } /> }
            </div>
        </actionButtons.Provider>
    )
}