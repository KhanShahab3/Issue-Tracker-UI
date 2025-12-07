import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";

const AdminLayout=()=>{
    return(
        <div>
            <SideBar/>
      <Outlet/>
        </div>
         
    )
}
export default AdminLayout;