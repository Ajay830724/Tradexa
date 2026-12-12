// import { holdings } from "../data/data"
import { useEffect, useState } from "react";
import axios from "axios"

// import { VerticalBarChart } from "./VerticalBarChart";

export default function Holdings(){

    const [allHoldings, setAllHoldings]= useState([]);

    useEffect(()=>{
        const fetchHoldings= async ()=>{
            try{
                let response= await axios.get("http://localhost:3000/allHoldings",{ withCredentials: true });
                // console.log(response.data);
                setAllHoldings(response.data?.allHoldings);
            }
            catch(err){
                console.log(`Your backend msg: ${err.response?.data?.message}`);
                console.log(`Error is: ${err.message}`);
            }
        };
        fetchHoldings();
    },[]);

    // Bar chart ..
    
    // const labels= allHoldings.map((subArr)=>subArr["name"]);
    // const data = {
    //   labels: labels,
    //   datasets: [{
    //     label: 'Holdings',
    //     data: allHoldings.map((stock)=>stock.price)
    //   }]
    // };

    // const allHoldings= holdings;
    return (
        <div className=" holdings p-3 nav-compo">
            <h2>Holding {allHoldings.length}</h2>
            <table className="holding-table">
                <thead>
                    <tr style={{fontSize:"13px"}}>
                        <td className="text-muted px-3">Instrument</td>
                        <td className="text-muted px-3">Qty.</td>
                        <td className="text-muted px-3">Avg. cost</td>
                        <td className="text-muted px-3">LTP</td>
                        <td className="text-muted px-3">Cur. val</td>
                        <td className="text-muted px-3">P&L</td>
                        <td className="text-muted px-3">Net chg.</td>
                        <td className="text-muted px-3">Day chg.</td>
                    </tr>
                </thead>
                <tbody>
                    { allHoldings.map((stock, idx)=>{
                        const currVal= stock.price * stock.qty;
                        const pnl = currVal - stock.avg * stock.qty;
                        const isProfit = pnl >= 0;
                        const profitClass= isProfit ? "profit" : "loss";
                        return (
                        <tr className="" key={idx}>
                            <td className=" px-3 ">{stock.name}</td>
                            <td className=" px-3 ">{stock.qty}</td>
                            <td className=" px-3 ">{stock.avg.toFixed(2)}</td>
                            <td className=" px-3 ">{stock.price.toFixed(2)}</td>
                            <td className=" px-3 ">{currVal.toFixed(2)}</td>
                            <td className={`px-3 ${profitClass}`}>{pnl.toFixed(2)}</td>
                            <td className={`px-3 ${profitClass}`}>{stock.net}</td>
                            <td className={`px-3 ${profitClass}`}>{stock.day}</td>
                        </tr>
                        )
                    })}
                </tbody>                
            </table>
            {/* <VerticalBarChart data={data}/> */}
        </div>
    )
}