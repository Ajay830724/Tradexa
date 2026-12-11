
export default function MarginDetails({logo,name}){
    return (
        <div className="">
           <p>{logo} {name}</p> 
           <div className="margin-data" style={{display:"flex"}}>
                <div style={{width:"150px", height:"100px", borderRight:"1px solid black"}}>
                    <h2 className="fs-1">{"37K"}</h2>
                    <p className="text-muted">Margin available</p>
                </div>
                <div className="marg-used" style={{lineHeight:"10px", padding:"20px"}}>                    
                    <p className="text-muted">Margins used 0</p>
                    <p className="text-muted">Opening balance 0</p>
                    <p><a href="" style={{textDecoration:"none"}}>View statement</a></p>
                </div>
            </div>   
        </div>
    )
}