import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Header from '@Templates/Header/index.js';
import StaticHeader from '@Components/StaticHeader/index.js';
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
  <StaticHeader tag="NAICS & SIC Sector Coverage" title="United States Industry Vertical Intelligence" 
        desc={<>Segment US commercial enterprises and buying committees across major 
            North American Industry Classification System (NAICS) sectors and regional hubs.</>} /> 
  <Services />
  <GeoSegment />
  <Footer />
 </div>);
};

export default Industries;