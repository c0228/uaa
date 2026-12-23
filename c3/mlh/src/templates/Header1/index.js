import React, { useEffect } from "react";
import { Nav, Icon } from "e-ui-react";
import { AppColors } from "@Utils/AppColors.js";
import useAuth from "@Hooks/useAuth/index.js";

const Header1 = ({ activeId })=>{
 const { userDetails } = useAuth();
 useEffect(()=>{
   console.log("userDetails [Header2]: ", userDetails?.profilePic);
 },[]);
 const NavMenuList = () =>{
  const menus = [{ id:'newsFeed', label: 'News Feed', url:'newsfeed' }, 
      { id:'watchIdeas', label: 'Watch Ideas', url:'watch-ideas' },
      { id:'explore', label: 'Explore', url:'explore' },
      { id:'myLocal', label: 'My Local', url:'my-local' },
      { id:'brandCommunity', label: 'Brand Community', url:'brand-community' }];
  return (<div className="d-flex">
      <ul className="navbar-nav">
        {menus?.map((m,i)=>{
          return (<li key={i} className="nav-item">
            <a className={(activeId===m?.id)?"nav-link active":"nav-link"} href={process.env.PROJECT_URL+m?.url} 
              style={{ color:(activeId===m?.id)?'#000':'#555' }}>
              <span><b>{m?.label}</b></span>
            </a>
          </li>);
        })}
    </ul>
   </div>);
 };
 return ( <nav className="navbar navbar-expand-sm" 
   style={{ backgroundColor:'#fff', zIndex:2, boxShadow:'1px 1px 1px 1px #ccc' }}>
 <div className="container-fluid">
   <div align="center" style={{ fontFamily: 'BloomsFree', fontSize:'22px', letterSpacing:'3px' }}>
      <span style={{ color:'#000' }}>my</span>
      <span style={{ color:'#000' }}>local</span>
      <span style={{ color:'#000' }}>hook</span>
   </div>
   <NavMenuList />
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