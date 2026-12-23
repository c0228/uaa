import React, { useEffect } from "react";
import { useParams } from "react-router";
import { ContainerFluid, Row, Col, Card } from "e-ui-react";
import Header1 from "@Templates/Header1/index.js";
import Breadcrumb from "./components/Breadcrumb/index.js";
import WhyStoryBoard from "./components/WhyStoryBoard/index.js";
import NewsFeedTag from "@Components/NewsFeedModule/NewsFeedTag/index.js";
import StoryKPIs from "./components/StoryKPIs/index.js";
import CoveredCategories from "./components/CoveredCategories/index.js";
import StoryContributors from "./components/StoryContributors/index.js";

import SearchNews from "./components/SearchNews/index.js";
import { data } from "./data.js";

const NewsStory = () =>{
 const { storyId } = useParams();
 useEffect(()=>{
    document.body.style.backgroundColor='#f9f9f9';
 },[]);
 
 return (<>
  <Header1 activeId="newsFeed" />
  <ContainerFluid className="mtop15p">
    <Row>
      <Col md={12}>
        <Breadcrumb data={data?.breadcrumb} />
      </Col>
    </Row>
    <Row className="mtop15p">
      <Col md={4}>
        {/** */}
        <div>
          <div><img src={data?.img} style={{ width:'100%', borderRadius:'8px' }} /></div>
          <div style={{ padding:'6px' }}>
            {/* */}
            <div style={{ marginTop:'8px' }}><span className="text-uppercase fw-semibold text-primary small">Story Board</span></div>
            <h3 className="fw-bold mb-0 text-dark" style={{ marginTop:'8px' }}>{data?.title}</h3>
            <div style={{ color:'#555', fontSize:'14px', marginTop:'8px' }}>{data?.desc}</div>
            <WhyStoryBoard />
            <div style={{ marginTop:'15px' }}>
              <NewsFeedTag tags={data?.tags} />
            </div>

            <StoryKPIs kpis={data?.kpis} />


            <CoveredCategories data={data?.coveredCategories} />
            <StoryContributors data={data?.storyContributors} />
            {/* */}
          </div>
        </div>
        {/** */}
      </Col>
      <Col md={8}>
        <SearchNews data={data?.records} />
      </Col>
    </Row>
    <Row>
        <Col md={4}>
        
        </Col>
        <Col md={8}>
        
        </Col>
    </Row>
  </ContainerFluid>
 </>);
};

export default NewsStory;