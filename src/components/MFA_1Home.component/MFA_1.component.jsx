import { use } from "react";
import { FooterComponent } from "../Footer.component/Footer.component";
import { MfaOneHeroComponent } from "../MFA_1Hero.component/MFA_1Hero.component";
import { SidebarComponent } from "../Sidebar.component/Sidebar.component";

import "./MFA_1.component.css"
import { useLocation } from "react-router-dom";

export const MFAOneHomeComponent = () => {
  const location=useLocation()
  const userEmail=location.state
  return (
    <div className="mfa-bg-container">
      <SidebarComponent />
      <div className="contents-box">
        <MfaOneHeroComponent mailId={userEmail} />
        <FooterComponent />
      </div>
    </div>
  );
};
