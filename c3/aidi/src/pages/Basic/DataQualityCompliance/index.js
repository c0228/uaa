import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Button, Icon, Card, Badge } from "e-ui-react";
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Header from '@Templates/Header/index.js';
import StaticHeader from '@Components/StaticHeader/index.js';
import Footer from '@Templates/Footer/index.js';

const DataQualityCompliance = () =>{
 useEffect(()=>{
   document.title = 'Data Intelligence';
 },[]);
 return (<div className="lh28p fs16p"> 
  <Header menulinks={HeaderMenu} activeId="data-quality-compliance"/>
  <StaticHeader tag="Governance & Stewardship" title="Responsible US B2B Data Sourcing, Validation & Compliance" 
          desc={<>Enterprise revenue operations depend on transparent provenance, continuous hygiene, and strict boundaries 
          between commercial B2B intelligence and personal consumer data.</>} /> 
  <Footer />
 </div>);
};

export default DataQualityCompliance;