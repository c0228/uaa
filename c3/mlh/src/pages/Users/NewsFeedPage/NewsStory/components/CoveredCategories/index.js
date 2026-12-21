import React from "react";
import SectionTitleHeader from "@Components/UIElements/SectionTitleHeader/index.js";
import './index.css';

const CoveredCategories = ({ data }) =>{
 return (<div>
  <SectionTitleHeader icon="fa-users" label="Covered Categories" />
  <div>
    {data?.map((d,i)=>{
        return (<div className="mtop5p">
            <span className="mlh-section-coveredCategories-category"><b>{d?.category}</b></span>
            <span className="mlh-section-coveredCategories-separator">/</span>
            <span className="mlh-section-coveredCategories-subcategory"><b>{d?.subcategory}</b></span>
        </div>);
    })}
  </div>
 </div>);
};

export default CoveredCategories;