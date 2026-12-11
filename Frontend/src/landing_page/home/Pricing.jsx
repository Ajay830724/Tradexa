export default function Pricing(){
    return(
        <div className="container mt-5 pt-5 mb-5">
            <div className="row">
                <div className="col-6">
                    <h3 className="mb-3">Unbeatable pricing</h3>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                </div>
                <div className="col-6">
                    <div className="row">
                        <div className="col-4 " >
                            <img style={{width:"70%"}} src="media/pricing-eq.svg" alt="" />                            
                            <p style={{fontSize:"14px"}}>Free account opening</p>
                        </div>
                        <div className="col-4 " >
                            <img style={{width:"70%"}} src="media/pricing-eq.svg" alt="" />                            
                            <p style={{fontSize:"14px"}}>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col-4 " >
                            <img style={{width:"70%"}} src="media/other-trades.svg" alt="" />                            
                            <p style={{fontSize:"14px"}}>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


