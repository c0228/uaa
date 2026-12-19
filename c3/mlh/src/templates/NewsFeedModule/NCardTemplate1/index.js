
import React from "react";
import { Icon } from "e-ui-react";
import NewsPropertyTag from "@Components/NewsFeedModule/NewsPropertytag/index.js";
import AuthorIdentity from "@Components/NewsFeedModule/AuthorIdentity/index.js";
import ArticleCategoryTag from "@Components/NewsFeedModule/ArticleCategoryTag/index.js";
import DateTemplate from "@Components/NewsFeedModule/DateTemplate";
import "./index.css";

const NCardTemplate1 = ({ data = {} }) => {
 const { id, img, url, activities = [], category, subcategory,
        title, desc, tags = [], isBookmarked = false, credits = {},
        createdBy = {} } = data;
 const { likes = 0, dislikes = 0, shares = 0, voices = 0 } = credits;
 const kpis = [{ icon: "fa-thumbs-up", value: likes },
        { icon: "fa-thumbs-down", value: dislikes },
        { icon: "fa-comment", value: shares }];
 return (<div className="newsFeedModule-nCardTemplate1-section" data-news-id={id}>
     {/* Article Image */}
     <div className="newsFeedModule-nCardTemplate1-imgSection">
        <a href={url || "#"}>
            <img className="newsFeedModule-nCardTemplate1-articleImg" src={img} alt={title || "News article"}
                loading="lazy" />
        </a>
        {/* Bookmark */}
        <div className="newsFeedModule-nCardTemplate1-bookmarkSection">
            <div align="center" className="newsFeedModule-nCardTemplate1-bookmarkIconBg">
                <Icon type="FontAwesome" name={isBookmarked?"fa-bookmark":"fa-bookmark-o"} size={14} />
            </div>
        </div>
     </div>
     {/* Article Content */}
     <div className="newsFeedModule-nCardTemplate1-nichesSection">
        {/* Category */}
        <ArticleCategoryTag category={category} subCategory={subcategory} />
        {/* Activities */}
        {activities.length > 0 && (<div className="mtop5p">
            {activities.map((activity) => (<NewsPropertyTag key={activity} type={activity} />))}
        </div>)}
        {/* Title */}
        <h4 className="mtop5p"><b>{title}</b></h4>
        {/* Description */}
        {desc && (<div className="mtop5p" style={{ color: "#777" }}>{desc}</div>)}
        {/* Tags */}
        {tags.length > 0 && (<div className="mtop5p">
            {tags.map((tag) => (<span key={tag} style={{ marginRight: "5px", marginBottom: "5px", fontSize: "12px",
                padding: "5px", border: "1px solid #ccc", color: "#777", backgroundColor: "#eee",
                borderRadius: "5px", display: "inline-block" }}>#{tag}</span>))}
        </div>)}
        {/* Footer */}
        <div style={{ display: "flex", marginTop: "15px" }}>
            {/* Author */}
            <div style={{ width: "40%", color: "#999", fontSize: "13px", paddingTop: "5px" }}>
                <div style={{ display: "flex", fontSize: "13px" }}>
                    <img src={createdBy.profilePic} alt={createdBy.name || "Author"}
                        style={{ width: "18px", height: "18px", borderRadius: "50%", objectFit: "cover" }} />
                        <span style={{ marginLeft: "5px" }}>
                            <div style={{ color: "#000" }}><b>{createdBy.name}</b></div>
                            <div>{createdBy.date}</div>
                        </span>
                </div>
            </div>
            {/* KPIs */}
            <div style={{ width: "60%", display: "flex", alignItems:'flex-end', justifyContent: "flex-end", flexWrap: "wrap" }}>
                {kpis.map((kpi) => (<span key={kpi.icon}>
                    <Icon type="FontAwesome" name={kpi.icon} size="13" color="#777" style={{ marginRight: "5px" }} />
                    <span style={{ fontSize: "13px", color: "#999", marginRight: "15px" }}>{kpi.value}</span>
                </span>))}
                <span style={{ marginLeft: "15px", fontSize: "14px", color: "#999" }}><b>{voices} Voices</b></span>
            </div>
        </div>
    </div>
 </div>);
};

export default NCardTemplate1;
