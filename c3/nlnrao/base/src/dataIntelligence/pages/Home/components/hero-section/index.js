import React from "react";
import './index.css';

const HeroSection = () =>{
 return (<div>
    <section id="top" className="hero-section">
    <div className="hero-grid-bg"></div>
    <div className="container-fluid position-relative">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <div className="badge-pill-glow mb-3">
            <i className="fa fa-shield text-success"></i>
            <span>ISO 27001 &bull; SOC 2 Type II &bull; GDPR &amp; CCPA Verified B2B Data</span>
          </div>
          <h1 className="display-5 fw-bold mb-3 lh-sm">
            Acquire High-Intent Customer Data Powered by <span style={{ color: '#60A5FA' }}>150+ Intelligence Tools</span>
          </h1>
          <p className="lead text-light opacity-75 mb-4" style={{ fontSize: '1.12rem' }}>
            Stop buying stale, single-source lead lists. Our Data Intelligence orchestrates a 150-tool waterfall enrichment, live web extraction, buyer-intent tracking, and multi-layer SMTP verification engine to deliver audit-ready B2B datasets directly into your CRM or cloud warehouse.
          </p>
          <div className="d-flex flex-wrap gap-3 mb-4">
            <a href="#order-data" className="btn btn-primary btn-lg px-4 py-3 fw-semibold rounded-3 shadow">
              <i className="fa fa-rocket me-2"></i> Order Custom B2B Dataset
            </a>
            <a href="#tools-directory" className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold rounded-3">
              <i className="fa fa-th-large me-2"></i> Explore All 150 Tools
            </a>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-4 small text-light opacity-75">
            <span><i className="fa fa-check-circle text-success me-1"></i> Zero Bounce Guarantee</span>
            <span><i className="fa fa-check-circle text-success me-1"></i> Direct Snowflake / S3 / CSV Delivery</span>
            <span><i className="fa fa-check-circle text-success me-1"></i> 24-Hour Turnaround</span>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="row g-3">
            <div className="col-6">
              <div className="kpi-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <i className="fa fa-cogs text-info fs-4"></i>
                  <span className="badge bg-primary bg-opacity-25 text-info">Active Stack</span>
                </div>
                <div className="kpi-value">150+</div>
                <div className="kpi-label">Integrated Data Tools</div>
              </div>
            </div>
            <div className="col-6">
              <div className="kpi-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <i className="fa fa-check-square-o text-success fs-4"></i>
                  <span className="badge bg-success bg-opacity-25 text-success">SLA Verified</span>
                </div>
                <div className="kpi-value">99.4%</div>
                <div className="kpi-label">Email Deliverability</div>
              </div>
            </div>
            <div className="col-6">
              <div className="kpi-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <i className="fa fa-lock text-warning fs-4"></i>
                  <span className="badge bg-warning bg-opacity-25 text-warning">Audited</span>
                </div>
                <div className="kpi-value">100%</div>
                <div className="kpi-label">GDPR / CCPA / ISO 27001</div>
              </div>
            </div>
            <div className="col-6">
              <div className="kpi-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <i className="fa fa-globe text-primary fs-4"></i>
                  <span className="badge bg-light bg-opacity-10 text-light">Global B2B</span>
                </div>
                <div className="kpi-value">500M+</div>
                <div className="kpi-label">Verified B2B Records</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
 </div>);
};

export default HeroSection;