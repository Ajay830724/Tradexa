import { useContext, useActionState } from "react";
import { actionButtons } from "./Context";
import axios from "axios";


export default function OrderForm({stock}){

    const {orderMode,setOrderAction} = useContext(actionButtons); 
    const handleBuy= async(prevData, currData)=>{
        let qty= currData.get("qty");
        let price= currData.get("price");      

        if(qty && price){
            try{
                const response= await axios.post("https://tradexa1.onrender.com/allOrders",{ qty, price, name:stock.name, mode:orderMode })
                console.log(response.data.message);
            }
            catch(err){
                console.log(`Your backend msg: ${err.response?.data?.message}`);
                console.log(`Error is: ${err.message}`);
            }

            setOrderAction(false);
            return {qty, price};
        }else{
            console.log("Missing form data");
        }
    }

    const [data, action, isPending] = useActionState(handleBuy,undefined); 


    return (
        <div className="mt-5 p-3 border buyActionWindow"  style={{backgroundColor:"#FBEFEF", margin:"0px" , padding:"0px"}}>
            {/* print stock name */}
            <div className="form-floating mt-4  " >
                <h2 >{stock.name || "..."}</h2>                
            </div>

            {/* use From for qty, price */}
            <form action={action} >
                <div className="form-floating mt-4">
                    <input type="number" className="form-control" id="qty" name="qty" defaultValue={data?.qty} />
                    {/* onChange={(ele)=>setStockQuantity(ele.target.value)} */}
                    <label htmlFor="qty">Qty.</label>
                </div>
                <div className="form-floating mt-3">
                    <input type="number" name="price" className="form-control" id="price" defaultValue={data?.price}  />
                    {/* onChange={(ele)=>setStockPrice(ele.target.value)} */}
                    <label htmlFor="price">Price.</label>
                </div>
                <div className="mt-4 px-3">
                    <button className="btn mx btn-light"  disabled={isPending} > { isPending ? "Pending..": orderMode}</button>  &nbsp;
                    <button className="btn mx btn-danger" onClick={()=>setOrderAction(false)}>Cancel</button>
                </div>
            </form>

        </div>
    )
}