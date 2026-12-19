import React from "react";
import { useParams } from "react-router";
import { ContainerFluid, Row, Col } from "e-ui-react";
import Header1 from "@Templates/Header1/index.js";

const NewsStory = () =>{
 const { storyId } = useParams();
 return (<>
  <Header1 activeId="newsFeed" />
  <ContainerFluid>
    <Row>
        <Col md={4}>
        
        </Col>
        <Col md={8}>
        
        </Col>
    </Row>
  </ContainerFluid>
  {storyId}
 </>);
};

export default NewsStory;