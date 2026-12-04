import {Route,BrowserRouter,Routes} from "react-router-dom"


import Login from "./components/Login"
import Dashboard from "./components/Dashboard"
import ForgotPassword from "./components/ForgotPassword";
import Register from "./components/Register";
import VendorRegistration from "./components/VendorRegistration";
import VendorDirectory from "./components/VendorDirectory";

const App=()=>(
<BrowserRouter>
    <Routes>
        <Route  path="/login" element={<Login/>}/>
        <Route  path="/register" element={<Register/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/vendor-registration" element={<VendorRegistration/>}/>
        <Route path="/vendors" element={<VendorDirectory />} />
    </Routes>


</BrowserRouter>

)

export default App;
