export default function  Hero()
{
    return(
        <div className="container p-5 mt-5 mb-5">
            <div className="row text-center fs-5" >
                <img className="col-7 mx-auto mb-5 "  src="media/homeHero.png" alt="img..." />
                <h2 className="t-color">Invest in everything</h2>
                <p className="mt-2 t-color">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button style={{border:"none"}}  className="sign-btn btn btn-dark fs-5 p-2 fw-medium ">Sign up for free</button>
            </div>
        </div>
    )
}