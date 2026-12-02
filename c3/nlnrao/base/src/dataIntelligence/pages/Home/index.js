import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@DIConfig/HeaderMenu.js';
import Header from '@DITemplates/Header/index.js';
import Footer from '@DITemplates/Footer/index.js';
import HeroSection from "./components/hero-section/index.js";
import DCSSSection from "./components/dcss-section/index.js";
import CFPMSection from "./components/cfpm-section/index.js";
import './index.css';

const Home = ({ meta }) =>{
 useEffect(()=>{
   document.title = 'Data Intelligence';
 },[]);
 return (<div className="mbot15p lh28p fs16p"> 
  <Header menulinks={[]} />
  <HeroSection />
  <DCSSSection />
  <CFPMSection />
  <Footer />
 </div>);
};

export default Home;