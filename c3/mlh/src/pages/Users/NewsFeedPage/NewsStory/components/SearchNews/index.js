import React from "react";
import { Row, Col, Card } from "e-ui-react";
import NCardTemplate1 from "@Templates/NewsFeedModule/NCardTemplate1/index.js";
import './index.css';

const SearchNews = ({ data }) =>{
 const PaginationDisplay = () =>{
  const total_records = data?.total_records;
  const page_size = data?.page_size;
  const total_pages = data?.total_pages;
  const current_page = data?.current_page;
  const start = total_records === 0 ? 0 : (current_page - 1) * page_size + 1;
  const end = Math.min(current_page * page_size, total_records);
  return (<div align="right" className="mt-2">
    <span className="text-secondary me-1">Showing</span>
    <span className="me-1"><b>{start} - {end}</b></span>
    <span className="text-secondary me-1">of</span>
    <span className="me-1"><b>{data?.total_records}</b></span>
    <span className="text-secondary me-1">articles</span>
    <span className="me-1">|</span>
    <span className="text-secondary me-1">Page</span>
    <span className="me-1"><b>{current_page}</b></span>
    <span className="text-secondary me-1">of</span>
    <span className="me-1"><b>{total_pages}</b></span>
 </div>);
 };
 const SearchHandler = (event) =>{

 };
 return (<>
 <div className="mlh-section-story-search-news">
    <div className="input-group">
        <input type="text" className="form-control mlh-section-story-search-news-input"
            placeholder="Search Articles within this Story ..." 
            onChange={(event) =>SearchHandler(event)}
            onKeyDown={(event) =>SearchHandler(event)} />
        <span className="mlh-section-story-search-news-icon-search">
            <i className="mlh-section-story-search-news-icon-search-i fa fa-search"></i>
        </span>
    </div>
 </div>

 <PaginationDisplay />

 <Row className="mt-2">
    {data?.news?.map((n,i2)=>{
        return (<Col key={i2} md={6}>
            <NCardTemplate1 data={n} />
        </Col>);
    })}
 </Row>

 <Row>
    <Col md={6}>
        <div style={{ marginTop:'10px' }}>
            <span className="text-secondary me-1">Total Articles in Story:</span> 
            <span className="me-1"><b>50</b></span>
            <span className="me-1">|</span>
            <span className="text-secondary me-1">Page</span> 
            <span className="me-1"><b>1</b></span>
            <span className="text-secondary me-1">of</span>
            <span className="me-1"><b>6</b></span>
        </div>
    </Col>
    <Col md={6}>
        <ul class="pagination">
            <li class="page-item disabled"><a class="page-link" href="#">Previous</a></li>
            <li class="page-item active"><a class="page-link" href="#">1</a></li>
            <li class="page-item"><a class="page-link" href="#">2</a></li>
            <li class="page-item"><a class="page-link" href="#">3</a></li>
            <li class="page-item"><a class="page-link" href="#">Next</a></li>
        </ul>
    </Col>
 </Row>

 </>);
};

export default SearchNews;