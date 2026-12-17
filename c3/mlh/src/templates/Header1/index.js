import React, { useEffect } from "react";
import { Nav, Icon } from "e-ui-react";
import { AppColors } from "@Utils/AppColors.js";
import useAuth from "@Hooks/useAuth/index.js";

const Header1 = ()=>{
 const { userDetails } = useAuth();
 useEffect(()=>{
   console.log("userDetails [Header2]: ", userDetails?.profilePic);
 },[]);
 return ( <nav className="navbar navbar-expand-sm" 
   style={{ backgroundColor:'#fff', zIndex:2, boxShadow:'1px 1px 1px 1px #ccc' }}>
 <div className="container-fluid">

   <div align="center" style={{ fontFamily: 'BloomsFree', fontSize:'22px', letterSpacing:'3px' }}>
      <span style={{ color:'#000' }}>my</span>
      <span style={{ color:'#000' }}>local</span>
      <span style={{ color:'#000' }}>hook</span>
   </div>

   <div className="d-flex">
      <ul className="navbar-nav">
      <li className="nav-item">
        <a className="nav-link active" href="#" style={{ color:'#000' }}>
         {/*<Icon type="FontAwesome" name="fa-newspaper-o" size={10} style={{ marginRight:'5px' }} /> */}
         <span><b>News Feed</b></span>
        </a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href="#" style={{ color:'#777' }}>
          {/*<Icon type="FontAwesome" name="fa-list-ol" size={10} style={{ marginRight:'5px' }} />*/}
          <span><b>Watch Ideas</b></span>
        </a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href="#" style={{ color:'#777' }}>
          {/*<Icon type="FontAwesome" name="fa-map-marker" size={10} style={{ marginRight:'5px' }} />*/}
          <span><b>My Local</b></span>
        </a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href="#" style={{ color:'#777' }}>
          {/*<Icon type="FontAwesome" name="fa-list-ol" size={10} style={{ marginRight:'5px' }} />*/}
          <span><b>Brand Community</b></span>
        </a>
      </li>
    </ul>
      {/*<div style={{ marginTop:'5px' }}>
      <div style={{ borderBottom:'2px solid #000', paddingBottom:'2px' }}>
         
         
      </div>
      </div> */}
   </div>
   <div className="d-flex">
      <div>
         <img src={userDetails?.profilePic}  referrerPolicy="no-referrer" 
            style={{ width:'30px', height:'30px', borderRadius:'50%', border:'2px solid #555' }} />
         <Icon type="FontAwesome" name="fa-caret-down" size={14} color="#555" style={{ marginLeft:'5px' }} />   
      </div>
   </div>
 </div>
</nav>);
};

export default Header1;