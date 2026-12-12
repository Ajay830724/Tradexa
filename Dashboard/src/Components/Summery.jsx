import MarginDetails from "./MarginDetails"

export default function Summery(){
       return (
        
            <div className="summery px-3">
                <div className="dash-user pt-2 fs-1">
                    <p>Hii, Ajay</p>
                </div>   

                {/* Margin details */}
                <div className="marg-details">
                    <MarginDetails logo={<i className="fa-solid fa-chart-pie"></i>} name={"Equity"}/>
                    <MarginDetails logo={<i className="fa-solid fa-droplet"></i>} name={"Commodity"}/>            
                </div> 

                {/* Holdings */}
                <div className="pt-5">
                    <p><i className="fa-solid fa-suitcase"></i> Holdings (17)</p> 
                    <div style={{display:"flex"}}>
                        <div style={{width:"180px", height:"100px", borderRight:"1px solid black"}}>
                            <div style={{display:"flex", alignItems:"end"}}>
                                <h2 className="fs-1" style={{color:"green"}}>
                                    {"2.24K"} 
                                </h2>
                                <p className="text-muted"> 
                                    {"+16.90%"} 
                                </p>
                            </div>
                            <p className="text-muted">P&L</p>
                        </div>
                        <div className="marg-used p-3" style={{lineHeight:"10px"}}>                    
                            <p className="text-muted">
                                Investment {"13.23k"}
                            </p>
                            <p className="text-muted">
                                Current value {"15.46k"}
                            </p>
                        </div>
                    </div>   
                </div> 
            </div>
    )
}