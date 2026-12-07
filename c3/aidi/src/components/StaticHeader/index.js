import React from "react";

const StaticHeader = ({ tag, title, desc }) =>{
 return (<section className="border-bottom industry-hero">
  <div className="container-fluid">
    <div className="col-lg-12">
      <span className="badge-pill-glow mb-3">{tag}</span>
      <h2 className="fw-bold industry-hero-title mb-3">{title}</h2>
      <p className="lead text-light opacity-75 mb-0">{desc}</p>
    </div>
  </div>
 </section>);
};

export default StaticHeader;