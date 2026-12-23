import React from "react";
import { Row, Col } from "e-ui-react";
import JContent from "./components/JContent/index.js";
import SearchIdeas from "./components/SearchIdeas/index.js";
import HowItWorks from "./components/HowItWorks/index.js";
import KpisData from "./components/KpisData/index.js";

const HeroSection = ({ data }) =>{
 return (<>
  <div className="mt-1 p-3" style={{ backgroundColor:'#f9f9f9', borderBottom:'1px solid #ccc' }}>
    <Row>
        <Col md={9}>
            <JContent />
            <SearchIdeas />
            <HowItWorks />
        </Col>
        <Col md={3}>
            <KpisData data={data} />
        </Col>
    </Row>
    </div>
 </>);
};

export default HeroSection;