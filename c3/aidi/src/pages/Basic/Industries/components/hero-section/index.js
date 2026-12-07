import React from "react";

const HeroSection = () =>{
 return (<section className="border-bottom industry-hero">
  <div className="container-fluid">
    <div className="col-lg-12">

      {/* Eyebrow */}
      <span className="badge-pill-glow mb-3">
        NAICS & SIC Sector Coverage
      </span>

      {/* Page Heading & Lead */}
      <h2 className="fw-bold industry-hero-title mb-3">United States Industry Vertical Intelligence</h2>
      <p className="lead text-light opacity-75 mb-0">Segment US commercial enterprises and buying committees across major 
        North American Industry Classification System (NAICS) sectors and regional hubs.</p>

    </div>
  </div>
</section>);
};

export default HeroSection;