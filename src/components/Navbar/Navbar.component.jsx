import { BiHomeAlt } from "react-icons/bi";
import "./Navbar.styles.css";
import appLogo from "../../assets/app_nav_logo.png"
import { useNavigate } from "react-router-dom";

export const NavbarComponent = () => {
     const navigate=useNavigate()

     const onClickHomeBtn=()=>{
        navigate("/")
     }
  return (<nav>
      <div className="nav-home-logo-box">
          <BiHomeAlt onClick={onClickHomeBtn} className="nav-home-logo"/>
          <p>Home</p>
      </div>
      <div className="nav-logo-box">
          <img  src={appLogo} className="nav-app-logo" alt="app-logo"/>
      </div>
  </nav>);
};
