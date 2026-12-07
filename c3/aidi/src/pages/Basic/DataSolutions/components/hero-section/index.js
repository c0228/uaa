import React from "react";
import './index.css';

const HeroSection = () =>{
  return (<section className="ds-hero">
      <div className="container-fluid ds-hero-grid">
        <div>
          <span className="badge-pill-glow mb-3">United States Enterprise B2B Data Infrastructure</span>
          <h1 className="ds-hero-title">Structured <span style={{ color:'#60a5fa' }}>US Business Intelligence & Decision-Maker</span> Data</h1>
          <p className="lead text-light opacity-75 mb-4" style={{ fontSize:'1.12rem' }}>
            Equip revenue, marketing, and recruiting teams with standardized American company firmographics, NAICS/SIC classifications, and corporate contact datasets engineered for CRM enrichment and outbound execution.
          </p>
          <div className="d-flex flex-wrap gap-3 mb-4">
            <a href="contact.html" className="btn btn-primary btn-lg px-4 py-3 fw-semibold rounded-3 shadow">Get a Data Sample</a>
            <a href="data-solutions.html" className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold rounded-3">Explore Data Solutions</a>
          </div>
          <div className="ds-hero-meta">
            <span className="ds-hero-meta-item">
              <i class="fa fa-check-circle text-success me-1"></i>
              50 US States & D.C. Coverage
            </span>
            <span className="ds-hero-meta-item">
              <i class="fa fa-check-circle text-success me-1"></i>
              NAICS & SIC Standardized
            </span>
            <span className="ds-hero-meta-item">
              <i class="fa fa-check-circle text-success me-1"></i>
              B2B Corporate Entities Only
            </span>
          </div>
        </div>

        {/* Structured Sample Record Visualization */}
        <aside className="data-preview-card" aria-label="Sample US Business Intelligence Schema">
          <div className="data-preview-header">
            <span className="data-preview-title">SAMPLE RECORD SCHEMA // US_CORP_ENTITY</span>
            <span className="data-preview-badge">JSON / CSV / API</span>
          </div>
          <div className="data-preview-body">
            <div className="record-field-grid">
              <div className="record-field full">
                <span className="field-label">Legal Entity & Headquarters</span>
                <span className="field-value">Midwest Precision Manufacturing Corp.</span>
                <span className="field-sub">4200 Industrial Pkwy, Suite 300, Columbus, OH 43228</span>
              </div>
              <div className="record-field">
                <span className="field-label">Industry Classification</span>
                <span className="field-value">NAICS 332710</span>
                <span className="field-sub">Machine Shops (SIC 3599)</span>
              </div>
              <div className="record-field">
                <span className="field-label">Firmographic Profile</span>
                <span className="field-value">250–499 Employees</span>
                <span className="field-sub">Est. Revenue Tier: $50M–$100M</span>
              </div>
              <div className="record-field">
                <span className="field-label">Corporate Decision-Maker</span>
                <span className="field-value">VP of Supply Chain</span>
                <span className="field-sub">Operations & Procurement</span>
              </div>
              <div className="record-field">
                <span className="field-label">Business Contact Channel</span>
                <span className="field-value">Corporate Work Email</span>
                <span className="field-sub">Direct Corporate Extension</span>
              </div>
            </div>
          </div>
          <div className="data-preview-footer">
            <span>Entity Type: Commercial B2B</span>
            <span>Delivery: Flat File / Warehouse Sync</span>
          </div>
        </aside>
      </div>
    </section>);
};

export default HeroSection;