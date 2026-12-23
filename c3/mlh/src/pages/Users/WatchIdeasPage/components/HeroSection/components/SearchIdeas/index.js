import React from "react";
import { Row, Col, Button, Icon } from "e-ui-react";
import './index.css';

const SearchIdeas = () =>{
 const SearchHandler = (event) =>{
    
 };
 return (<div className="mt-3">
  <Row>
    <Col md={6}>
        <div className="input-group">
        <input type="text" className="form-control mlh-section-ideas-input"
            placeholder="Search an Idea" 
            onChange={(event) =>SearchHandler(event)}
            onKeyDown={(event) =>SearchHandler(event)} />
        <span className="mlh-section-ideas-icon-search">
            <i className="mlh-section-ideas-icon-search-i fa fa-search"></i>
        </span>
        </div>
    </Col>
    <Col md={6}>
        <Button type="danger" size={13} style={{ paddingLeft:'15px', paddingRight:'15px' }}>
            <Icon type="FontAwesome" name="fa-plus-circle" size={12} style={{ marginRight:'5px' }} />
            <Icon type="FontAwesome" name="fa-lightbulb-o" size={12} style={{ marginRight:'5px' }} />
            <b>Create an Idea !</b>
        </Button>
    </Col>
  </Row>
 </div>);
};

export default SearchIdeas;