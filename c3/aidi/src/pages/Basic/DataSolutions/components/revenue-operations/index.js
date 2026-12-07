import React from "react";

const RevenueOperations = () =>{
 return (<section className="py-5 bg-white">
  <div className="container-fluid">
    
    {/* Centered Section Header */}
    <div className="mb-5">
      <span className="d-inline-block text-uppercase fw-semibold text-primary small mb-2" style={{ letterSpacing: '0.05em' }}>
        Built for Revenue & Operations
      </span>
      <h2 className="fw-bold mb-3">Supporting US B2B Organizations Across the Revenue Lifecycle</h2>
      <p className="lead text-secondary mb-0">
        From high-velocity outbound sales organizations to national recruitment firms, our datasets integrate directly into existing commercial workflows.
      </p>
    </div>

    {/* 4-Column Responsive Grid */}
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
      
      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">B2B Sales & SDR Teams</h3>
            <p className="text-secondary">
              Build territory account lists, identify key buying committee members, and eliminate manual account research prior to outreach.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">B2B Marketing Teams</h3>
            <p className="text-secondary">
              Power Account-Based Marketing (ABM) campaigns, segment audience lists by firmographics, and enrich inbound CRM leads.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Lead Generation & Marketing Agencies</h3>
            <p className="text-secondary">
              Source custom multi-client prospect cohorts across specific US verticals and regional markets with clean CSV/Excel deliverables.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">SaaS & Enterprise RevOps</h3>
            <p className="text-secondary">
              Standardize CRM account hierarchies, map Total Addressable Market (TAM) segments, and maintain clean account records.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Recruitment & Executive Search</h3>
            <p className="text-secondary">
              Map organizational leadership structures, identify hiring managers, and benchmark talent pools across US industries.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Business Development Teams</h3>
            <p className="text-secondary">
              Identify channel partners, regional distributors, and strategic alliance targets filtered by company size and location.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Small & Medium Businesses</h3>
            <p className="text-secondary">
              Launch targeted local or regional B2B outreach across specific US states, cities, and ZIP codes without enterprise overhead.
            </p>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card h-100 border rounded-3 shadow-sm">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Market Research & Strategy</h3>
            <p className="text-secondary">
              Analyze US industry density, regional establishment counts, and competitive landscapes using structured NAICS data.
            </p>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>);
};

export default RevenueOperations;