import React, { useEffect } from "react";
import { ContainerFluid, Row, Col, Icon } from "e-ui-react";
import NewsPropertyTag from "@Components/NewsFeedModule/NewsPropertytag/index.js";
import AuthorIdentity from "@Components/NewsFeedModule/AuthorIdentity/index.js";
import ArticleCategoryTag from "@Components/NewsFeedModule/ArticleCategoryTag/index.js";
import DateTemplate from "@Components/NewsFeedModule/DateTemplate";
import './index.css';

const NCardTemplate2 = ({ data }) =>{
 const { id, img, url, activities = [], category, subcategory,
        title, desc, tags = [], isBookmarked = false, credits = {},
        createdBy = {} } = data;
 const { likes = 0, dislikes = 0, shares = 0, voices = 0 } = credits;
 const kpis = [{ icon: "fa-thumbs-up", value: likes },
        { icon: "fa-thumbs-down", value: dislikes },
        { icon: "fa-comment", value: shares }];
 useEffect(()=>{
  console.log(data);
 },[data]);
 return (<>
    <div style={{ padding:'15px', border:'1px solid #ddd', backgroundColor:'#fff', marginBottom:'15px', borderRadius:'12px', overflow:'hidden' }}>
    <Row>
        <Col md={6}><ArticleCategoryTag category={category} subCategory={subcategory} /></Col>
        <Col md={6}>
            <div align="right">
                <Icon type="FontAwesome" name="fa-bookmark-o" size="13" style={{ marginRight:'5px' }} />
            </div>
        </Col>
    </Row>
    <Row>
        <Col md={5}>
            <img src={img} alt={title || "News article"} loading="lazy" style={{ width:'100%', borderRadius: '15px', boxShadow:'2px 2px 2px 2px #808080' }} />
        </Col>
        <Col md={7}>
            <div style={{ display:'flex', marginBottom:'15px' }}>
                <div style={{ width:'75%' }}><AuthorIdentity /></div>
                <div align="right" style={{ width:'25%' }}><DateTemplate /></div>
            </div>
            <div>
                {activities.length > 0 && (<div className="mtop5p">
                    {activities.map((activity) => (<NewsPropertyTag key={activity} type={activity} />))}
                </div>)}
                <div className="mtop5p"><h4><b>{title}</b></h4></div>
                <div className="mtop5p" style={{ color:'#777' }}>{desc}</div>
            </div>
        </Col>
    </Row>
    <div style={{ paddingTop:'15px' }}>
    {/* Tags */}
    <Row>
        <Col md={12}>
        {tags.length > 0 && (<div className="mtop5p">
            {tags.map((tag) => (<span key={tag} style={{ marginRight: "5px", marginBottom: "5px", fontSize: "12px",
                padding: "5px", border: "1px solid #ccc", color: "#777", backgroundColor: "#eee",
                borderRadius: "5px", display: "inline-block" }}>#{tag}</span>))}
        </div>)}
        </Col>
    </Row>
    </div>
    {/* KPIs */}
    <div style={{ width: "100%", display: "flex", justifyContent: "flex-end", paddingTop:'8px', flexWrap: "wrap" }}>
    {kpis.map((kpi) => (<span key={kpi.icon}>
        <Icon type="FontAwesome" name={kpi.icon} size="13" color="#777" style={{ marginRight: "5px" }} />
        <span style={{ fontSize: "13px", color: "#999", marginRight: "15px" }}>{kpi.value}</span>
    </span>))}
    <span style={{ marginLeft: "15px", fontSize: "14px", color: "#999" }}><b>{voices} Voices</b></span>
    </div>
  </div>
 </>);
};

export default NCardTemplate2;