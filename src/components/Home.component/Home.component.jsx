import { useState } from "react"
import { SidebarComponent } from "../Sidebar.component/Sidebar.component"
import "./Home.styles.css"
import { HeroComponent } from "../Hero.component/Hero.component"
import { FooterComponent } from "../Footer.component/Footer.component"

export const HomeComponent=()=>{
  return(
      <div className="home-bg-container">
           <SidebarComponent/>
           <div className="contents-box">
               <HeroComponent/>
               <FooterComponent/>
           </div>
      </div>
  )    
}