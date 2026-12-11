import { Route,Routes } from "react-router";
import Summery from "./Summery";
import Holdings from "./Holdings";
import Positions from "./Positions";
import Orders from "./Orders";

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
                    <Route path="/signup" element={ <h1>signup Page</h1>} />
                    <Route path="/login" element={ <h1>login Page</h1>} />
                </Routes>
        </div>
    )
}