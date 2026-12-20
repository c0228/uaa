import React from "react";
import { useParams } from "react-router";
import { ContainerFluid, Row, Col } from "e-ui-react";
import Header1 from "@Templates/Header1/index.js";
import Breadcrumb from "./components/Breadcrumb/index.js";
import NewsFeedTag from "@Components/NewsFeedModule/NewsFeedTag/index.js";

const NewsStory = () =>{
 const { storyId } = useParams();
 const data = {
  breadcrumb: [{ url: process.env.PROJECT_URL+'newsfeed', label: 'News Feed' },
            { url: '#', label: 'Hyderabad City metro Expansion' }],
  title: 'Hyderabad City Metro Expansion',
  desc: 'Updates on Phase 03 corridor developments, including the new Airport Line and extensions to major residential hubs across Hyderabad.',
  img: 'https://cdn.i-scmp.com/sites/default/files/styles/1200x800/public/d8/images/canvas/2026/11/20/ac3fe4cb-8602-4f1f-b60f-9d61d454438b_67df5ce5.jpg',
  tags:["LocalIssues","Elections","Voting","Candidates","Polling","Result"],
 };
 return (<>
  <Header1 activeId="newsFeed" />
  <ContainerFluid className="mtop15p">
    <Row>
      <Col md={12}><Breadcrumb data={data?.breadcrumb} /></Col>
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
            <div style={{ marginTop:'8px' }}>
              <NewsFeedTag tags={data?.tags} />
            </div>
            {/* */}
          </div>
        </div>
        {/** */}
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