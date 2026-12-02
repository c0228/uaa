import React, { useState } from "react";
import { Link } from 'react-router-dom';
import './index.css';

export const LogoTitle = ()=>{
 return (<div className="d-flex align-items-center gap-2 mb-3">
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#2563EB"/>
      <path d="M10 25V11L18 21V11" stroke="white" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="25" cy="14" r="3" fill="#10B981"/>
      <path d="M25 19V25" stroke="#93C5FD" stroke-width="2.6" stroke-linecap="round"/>
    </svg>
    <span className="brand-font fw-bold fs-5">Data Intelligence</span>
 </div>);
};

const Header = ({ activeId, menulinks })=>{
 const [showCollapse, setShowCollapse] = useState(false);
 return ( <nav className="navbar navbar-expand-sm">
 <div className="container-fluid nav-menu-container-fluid"> 
   <LogoTitle />
   <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar"
   onClick={()=>setShowCollapse(!showCollapse)}>
     <i className="fa fa-bars" style={{ paddingTop:'5px', paddingBottom:'5px' }}></i>
   </button>
   <div className={showCollapse?"collapse navbar-collapse show":"collapse navbar-collapse"} id="collapsibleNavbar">
   <div className="nav-menu-scroll-wrapper">
    <ul className="navbar-nav">
      {menulinks?.map((menu,index)=>{
        return (<li key={index} className="nav-item">
          <a className={(activeId===menu?.id)?"nav-link active":"nav-link"} 
            href={process.env.PROJECT_DI_URL+menu?.url}><span><b>{menu?.label}</b></span></a>
        </li>);
      })}
      </ul>
      </div>
   </div>
   </div>
</nav>);
};

export default Header;