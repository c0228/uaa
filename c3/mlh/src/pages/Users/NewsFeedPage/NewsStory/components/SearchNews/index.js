import React from "react";
import { Card } from "e-ui-react";
import './index.css';

const SearchNews = () =>{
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

 <div align="right" className="mt-2">
    <span className="text-secondary me-1">Showing</span>
    <span className="me-1"><b>1 - 9</b></span>
    <span className="text-secondary me-1">of</span>
    <span className="me-1"><b>50</b></span>
    <span className="text-secondary me-1">articles</span>
    <span className="me-1">|</span>
    <span className="text-secondary me-1">Page</span>
    <span className="me-1"><b>1</b></span>
    <span className="text-secondary me-1">of</span>
    <span className="me-1"><b>6</b></span>
 </div>
 </>);
};

export default SearchNews;