import { Route,Routes } from "react-router";
import Summery from "./Summery";
import Holdings from "./Holdings";
import Positions from "./Positions";
import Orders from "./Orders";
import Login from "./Login";
import Register from "./Register";

export default function DashboardDetails(){
    return (
        <div className="dashboard-details mt-2 p-1">
            <Routes>
                    <Route path="/" element={ <Summery/>} />
                    <Route path="/summery" element={ <Summery/>} />
                    <Route path="/orders" element={ <Orders/>} />
                    <Route path="/holdings" element={ <Holdings/>} />
                    <Route path="/positions" element={ <Positions/>} />
                    <Route path="/ipo" element={ <h1>ipo Page</h1>} />
                    <Route path="/signup" element={ <Register/>} />
                    <Route path="/login" element={ <Login/>} />
                    <Route path="/logout" element={ <Login/>} />
                </Routes>
        </div>
    )
}