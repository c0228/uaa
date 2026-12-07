import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Header from '@Templates/Header/index.js';
import HeroSection from './components/hero-section/index.js';
import CoreCapabilities from './components/core-capabilities/index.js';
import StandardRecords from './components/standard-records/index.js';
import RevenueOperations from "./components/revenue-operations/index.js";
import Footer from '@Templates/Footer/index.js';
import './index.css';

const DataSolutions = () =>{
 useEffect(()=>{
   document.title = 'Data Intelligence';
 },[]);
 return (<div className="lh28p fs16p"> 
  <Header menulinks={HeaderMenu} activeId="data-solutions" />
    <HeroSection />
    <CoreCapabilities />
    <StandardRecords />
    <RevenueOperations />
  <Footer />
 </div>);
};

export default DataSolutions;