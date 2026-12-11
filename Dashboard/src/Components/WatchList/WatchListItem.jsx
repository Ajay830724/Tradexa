import { useContext } from "react";
import { actionButtons } from "./Context";

export default function WatchListItem({stock}){
    // const { setBuyAction, setStockData, setMode} = useContext(actionButtons);
    const { setOrderAction, setOrderData , orderMode, setOrderMode} = useContext(actionButtons);
    return (
        <div className="watchlist-items px-3">
            <p>{stock.name}</p>
            <div className="px-2">
                <span>{stock.percent}</span> &nbsp;  
                {  stock.isDown ? (<span className="down">&#8964;</span>) : (<span className="up">&#94;</span>)  }&nbsp;&nbsp;
                <span className={stock.isDown ? "down" : "up"}>{stock.price}</span>
            </div>

            <div className="btns">
                <button  className="btn btn-primary " onClick={()=>{setOrderAction(true); setOrderData(stock); setOrderMode("Buy")}}>B</button> &nbsp;
                <button  className="btn btn-danger" onClick={()=>{setOrderAction(true); setOrderData(stock) ; setOrderMode("Sell")}}>S </button>&nbsp;
                <button  className="btn btn-light border"><i className="fa-solid fa-arrow-trend-up"></i></button>&nbsp;
                <button  className="btn btn-light border"><i className="fa-regular fa-trash-can"></i></button>&nbsp;
            </div>
        </div>
    )
}