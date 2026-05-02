import { NavbarComponent } from "../components/Navbar/Navbar.component";
import { Outlet } from "react-router-dom";

export const Layout=()=>{
      return(
          <>
            <NavbarComponent/>
            <Outlet/>
          </>
      )
}