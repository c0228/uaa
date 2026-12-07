import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Header from '@Templates/Header/index.js';
import HeroSection from './components/hero-section/index.js';
import Services from './components/services/index.js';
import GeoSegment from './components/geo-segment/index.js';
import Footer from '@Templates/Footer/index.js';
import './index.css';

const Industries = () =>{
 useEffect(()=>{
   document.title = 'Data Intelligence';
 },[]);
 return (<div className="lh28p fs16p"> 
  <Header menulinks={HeaderMenu} activeId="industries" />
  <HeroSection />  
  <Services />
  <GeoSegment />
  <Footer />
 </div>);
};

export default Industries;