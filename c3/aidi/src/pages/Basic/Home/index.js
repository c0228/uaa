import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Header from '@Templates/Header/index.js';
import Footer from '@Templates/Footer/index.js';
import HeroSection from "./components/hero-section/index.js";
import DCSSSection from "./components/dcss-section/index.js";
import CFPMSection from "./components/cfpm-section/index.js";
import './index.css';

const Home = () =>{
 useEffect(()=>{
   document.title = 'Data Intelligence';
 },[]);
 return (<div className="lh28p fs16p"> 
  <Header menulinks={HeaderMenu} activeId="home" />
  <HeroSection />
  <DCSSSection />
  <CFPMSection />
  <Footer />
 </div>);
};

export default Home;