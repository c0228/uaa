import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Header from '@Templates/Header/index.js';
import StaticHeader from '@Components/StaticHeader/index.js';
import Footer from '@Templates/Footer/index.js';

const ContactUs = () =>{
 useEffect(()=>{
   document.title = 'Data Intelligence';
 },[]);
 return (<div className="lh28p fs16p"> 
  <Header menulinks={HeaderMenu} activeId="contact-us" />
  <StaticHeader tag="Custom Sample & Consultation" title="Request a Tailored US B2B Data Sample" 
            desc={<>Define your target American industries, geographic territories, company size tiers, and 
              decision-maker titles. Our data engineering team will prepare a custom sample file and record count.</>} /> 
  <Footer />
 </div>);
};

export default ContactUs;