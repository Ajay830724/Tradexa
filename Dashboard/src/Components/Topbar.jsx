import { NavLink ,Link,useNavigate } from "react-router"
import axios from "axios";
// import { AuthContext } from "./WatchList/Context";
import { useContext } from "react";

import { AuthContext } from "./WatchList/Context";
import { useEffect } from "react";


export default function Topbar(){
    const navigate = useNavigate();
    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

    const handleLogout = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post( "https://tradexa1.onrender.com/logout", {}, { withCredentials: true } );
            console.log(response.data.message);
            setIsLoggedIn(false);
            navigate("/login");

        } catch (error) {
            console.log("Logout Failed:", error);
        }
    };


    // console.log(`user is : ${isLoggedIn}`)
    return(
        <div className=" topbar border-bottom">
            <div className="col-4 p-3 border-end border-end nav1">
                <div className="nifty">
                    {/* style={{fontSize:"14px"}} */}
                    <span><b>NIFTY 50</b></span>&nbsp;
                    <span style={{color:"red"}}><b>18181.75</b> </span>&nbsp;
                    <span className="text-muted"><b>-0.65 %</b></span>&nbsp;
                </div>
                <div className="sensex">
                    <span><b>SENSEX</b></span>&nbsp;
                    <span style={{color:"red"}}><b>18181.75</b></span>&nbsp;
                    <span className="text-muted"><b>-0.65 %</b></span>&nbsp;
                </div>
            </div>
            <div className="col-8 nav2 px-2">
                <div className="logo">
                    {/* <NavLink></NavLink> */}
                    <Link to="/">
                        <img style={{width:"30px", height:"30px" }} src="/media/kite-logo.svg" alt="" />
                    </Link>
                </div>
                <div className="">
                    <ul className="nav2-list">                        
                        <li>
                            <NavLink to="/summery"><b>Summery</b> </NavLink>                            
                        </li>
                        <li>
                            <NavLink to="/orders"><b>Orders</b> </NavLink>                            
                        </li>
                        <li>
                            <NavLink to="/holdings"><b>Holdings</b> </NavLink>                            
                        </li>
                        <li>
                            <NavLink to="/positions"><b>Positions</b> </NavLink>                            
                        </li>
                        <li>
                            <NavLink to="/ipo"><b>IPO/Bids</b> </NavLink>                            
                        </li>
                        {isLoggedIn ? (
                                <li>
                                    <NavLink to="/logout" onClick={handleLogout}><b>Logout</b> </NavLink>                            
                                </li>
                            ):(
                            <>
                                <li>
                                    <NavLink to="/signup"><b>Signup</b> </NavLink>                            
                                </li>
                                <li>
                                    <NavLink to="/login"><b>Login</b> </NavLink>                            
                                </li>                        
                            </>

                            )                        
                        }
    
                    </ul>
                </div>
            </div>
        </div>
    )
}
