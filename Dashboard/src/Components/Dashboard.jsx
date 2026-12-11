import DashboardDetails from "./DashboardDetails";
import Watchlist from "./WatchList/Watchlist";

export default function Dashboard(){
    return(
        <div className="mb-5 py-5 dashboard">
            <Watchlist/>
            <DashboardDetails/>
        </div>
    )
}