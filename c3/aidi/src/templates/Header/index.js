import React from "react";
import { Nav } from "e-ui-react";

const Header = ({ activeId, menulinks })=>{
 return ( <nav className="navbar navbar-expand-sm">
  
 <div className="container-fluid">
   <div style={{ display:'flex', marginRight:'15px', marginTop:'-10px' }}><b>AI Data Intelligence</b></div>
   <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
     <span className="navbar-toggler-icon"></span>
   </button>
   <div className="collapse navbar-collapse" id="collapsibleNavbar">
       <div className="me-auto">
           <Nav menulinks={menulinks} activeId={activeId} />
       </div>
   </div>
   <div  className="d-flex">
      <a href={process.env.PROJECT_URL+"tools-budget-calculator"}>
      <button className="btn btn-success" type="button" style={{ fontSize:'14px' }}><b>150+ Tools Budget Calculator</b></button>
      </a>
   </div>
 </div>
</nav>);
};

export default Header;