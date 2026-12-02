import React, { useEffect } from "react";
import { useParams } from "react-router-dom"; 
import Header from '@DITemplates/Header/index.js';
import ConfirmCode from "./components/confirm-code/index.js";

const Download = () =>{
 const { data } = useParams();
 useEffect(()=>{
   document.title = 'Data Intelligence | Secure Client Data Vault & ZIP Archive Delivery';
 },[]);
 return (<div className="mbot15p lh28p fs16p"> 
  <Header menulinks={[]} />
  <ConfirmCode />
  </div>);
};

export default Download;