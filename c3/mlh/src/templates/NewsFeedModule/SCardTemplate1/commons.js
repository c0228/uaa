import React, { useState } from "react";
import { Row, Col, Button, Icon } from "e-ui-react";
import { BoardTag } from "@Components/NewsFeedModule/BoardTag/index.js";
import AuthorIdentity from "@Components/NewsFeedModule/AuthorIdentity/index.js";

/**
 * Reusable Article Card
 * variant: "compact" (default 2-col list) | "featured" (full-width lead row)
 */
export const NFCard = ({ index, data, variant = "compact" }) => {
  const isFeatured = variant === "featured";
  return (
    <div style={{ display: "flex", alignItems: "flex-start", marginTop: "10px" }}>
      <div style={{ width: isFeatured ? "9%" : "13%", minWidth: "44px" }}>
        <span style={{ fontSize: isFeatured ? "44px" : "38px", lineHeight: 1, color: "#0d6efd" }}><b>{index}</b></span>
      </div>
      <div style={{ width: isFeatured ? "91%" : "87%" }}>
        <div style={{ display: "flex", alignItems: "flex-start" }}>
          <img
            style={{
              width: isFeatured ? "34%" : "30%",
              height: "auto",
              borderRadius: "8px",
              objectFit: "cover",
            }}
            src={data?.img}
            alt={data?.title}
          />

          <div style={{ width: isFeatured ? "66%" : "70%", paddingLeft: "15px" }}>
            <div>
              {isFeatured ? (
                <h3><b>{data?.title}</b></h3>
              ) : (
                <h4><b>{data?.title}</b></h4>
              )}
            </div>
            <div style={{ color: "#555" }}>{data?.desc}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Reusable Left Storyboard Column (md={4})
 */
export const StoryColumn = ({ data }) => {
  const [isWatching, setIsWatching] = useState(data?.isWatching);
  return (
  <Col md={4}>
    <img
      style={{ width: "100%", borderRadius: "8px" }}
      src={data?.img}
      alt={data?.title}
    />
    <div className="mtop15p">
      <BoardTag label="STORYBOARD" flavour="blue" />
      <span className="pull-right">
        <Icon type="FontAwesome" name="fa-bookmark-o" />
      </span>
    </div>
    <div className="mtop5p">
      <h3><b>{data?.title}</b></h3>
    </div>
    <div style={{ color: "#555" }}>{data?.desc}</div>
    <div className="mtop5p">
      {data?.tags?.map((d,i)=>{
        return (<span key={i} style={{ marginRight:'5px', marginBottom:'5px', fontSize:'12px', 
          padding:'5px', border:'1px solid #555', color:'#555', borderRadius:'5px' }}>#{d}</span>);
      })}
    </div>
    <div style={{ display:'flex',  marginTop:'15px', marginBottom:'15px' }}>
      <div style={{ width:'65%' }}>
        <AuthorIdentity />
      </div>
      <div style={{ width:'35%' }}>
        <div align="right" className="mtop5p">
          {isWatching?(<>
            <Button type="outline-success" onClick={()=>setIsWatching(!isWatching)}>
              <Icon type="FontAwesome" name="fa-check" size={11}  style={{ marginRight:'5px' }} />
              <b>Watching</b>
            </Button>
            </>):(<>
            <Button type="primary" onClick={()=>setIsWatching(!isWatching)}>
              <Icon type="FontAwesome" name="fa-binoculars" size={11}  style={{ marginRight:'5px' }} />
              <b>Watch this Story</b>
            </Button>
          </>)}
        </div>
      </div>
    </div>
  </Col>);
};

export const ViewAllButton = ({ url }) => (
  <Row>
    <div align="center" style={{ marginTop: "14px", marginBottom: "8px" }}>
      <Button type="outline-dark" onClick={()=>{
        window.location.href = process.env.PROJECT_URL + url;
      }}>
        <Icon
          type="FontAwesome"
          name="fa-plus-circle"
          size={11}
          style={{ marginRight: "5px" }}
        />
        <b>View All Articles</b>
      </Button>
    </div>
  </Row>
);

export const StoryCardShell = ({ data, viewBtn, children }) => (
  <div className="list-group">
    <div
      className="list-group-item"
      style={{ borderLeft: "5px solid #0d6efd", backgroundColor: "#e6f4ff" }}
    >
      <Row style={{ marginTop: "15px" }}>
        <StoryColumn data={data} />
        <Col md={8}>
          <div><h5><b>Related Articles</b></h5></div>
          {children}
          {viewBtn?.required && (<ViewAllButton url={data?.url} />)}
          
        </Col>
      </Row>
    </div>
  </div>
);