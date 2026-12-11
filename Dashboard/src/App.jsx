import Home from "./Components/home";
import {BrowserRouter , NavLink ,Route,Routes} from "react-router"



function App() {
  return (
    <>
      <BrowserRouter>
        <Home/>
      </BrowserRouter>
    </>
  )
}

export default App
