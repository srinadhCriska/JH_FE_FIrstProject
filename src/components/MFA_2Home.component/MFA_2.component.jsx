import { useLocation } from "react-router-dom";
import { FooterComponent } from "../Footer.component/Footer.component";
import { MfaTwoHeroComponent } from "../MFA_2Hero.component/MFA_2Hero.component";

import { SidebarComponent } from "../Sidebar.component/Sidebar.component";

import "./MFA_2.styles.css"

export const MFATwoHomeComponent = () => {
    const location=useLocation()
    const loginOtp=location.state
    console.log(loginOtp,"Otp received in MFA_2 home comp");
    
    
  return (
    <div className="mfa-bg-container">
      <SidebarComponent />
      <div className="contents-box">
        <MfaTwoHeroComponent userOtp={loginOtp} />
        <FooterComponent />
      </div>
    </div>
  );
};
