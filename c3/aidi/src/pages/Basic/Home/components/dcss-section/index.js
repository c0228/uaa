import React from "react";
import './index.css';

const DCSSSection = () =>{
 return (<div>
    <section id="compliance" className="section-padding bg-white border-bottom">
    <div className="container-fluid">
      <div className="text-center max-w-3xl mx-auto mb-5">
        <span className="section-eyebrow">Enterprise Data Governance</span>
        <h2 className="fw-bold display-6 mb-3">How We Standardize, Govern &amp; Share Data</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: '720px' }}>
          Every dataset exported from NexusData Intelligence adheres to strict international privacy mandates, cryptographic transport protocols, and deterministic schema normalization.
        </p>
      </div>

      {/* 3 Core Compliance & Security Pillars */}
      <div className="row g-4 mb-5">
        <div className="col-lg-4">
          <div className="compliance-card">
            <div className="icon-box-blue"><i className="fa fa-balance-scale"></i></div>
            <h4 className="fw-bold h5 mb-2">GDPR &amp; CCPA/CPRA Governance</h4>
            <p className="text-muted small mb-3">
              Strict adherence to EU GDPR Article 6(1)(f) Legitimate Interest assessments and California CCPA/CPRA transparency rules.
            </p>
            <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-2">
              <li><i className="fa fa-check text-primary me-2"></i><strong>Lawful Basis &amp; Provenance:</strong> Publicly disclosed corporate records &amp; opt-in partner feeds with timestamped lineage.</li>
              <li><i className="fa fa-check text-primary me-2"></i><strong>Automated Opt-Out Sync:</strong> Real-time suppression against global Do-Not-Contact (DNC) and DSR erasure registries.</li>
              <li><i className="fa fa-check text-primary me-2"></i><strong>Data Minimization:</strong> Strictly business-contextual attributes—zero sensitive personal consumer PII.</li>
            </ul>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="compliance-card">
            <div className="icon-box-emerald"><i className="fa fa-shield"></i></div>
            <h4 className="fw-bold h5 mb-2">ISO/IEC 27001 &amp; SOC 2 Type II</h4>
            <p className="text-muted small mb-3">
              Zero-trust infrastructure engineered to protect every byte from ingestion through multi-tool enrichment to client handoff.
            </p>
            <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-2">
              <li><i className="fa fa-check text-success me-2"></i><strong>AES-256 &amp; TLS 1.3:</strong> Hardware-backed AES-256 encryption at rest and mandatory TLS 1.3 cryptographic tunnels in transit.</li>
              <li><i className="fa fa-check text-success me-2"></i><strong>RBAC &amp; Ephemeral Staging:</strong> Role-Based Access Control with automated 7-day purge of staging buckets post-delivery.</li>
              <li><i className="fa fa-check text-success me-2"></i><strong>Immutable Audit Logs:</strong> Full cryptographic hash trails of every enrichment API call and validation check.</li>
            </ul>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="compliance-card">
            <div className="icon-box-blue"><i className="fa fa-exchange"></i></div>
            <h4 className="fw-bold h5 mb-2">Enterprise Data Sharing Channels</h4>
            <p className="text-muted small mb-3">
              Seamless, zero-friction delivery formatted to your exact warehouse, CRM, or RevOps ingestion schema.
            </p>
            <div className="row g-2 mt-1">
              <div className="col-6">
                <div className="delivery-pill"><i className="fa fa-terminal text-primary"></i> Encrypted SFTP</div>
              </div>
              <div className="col-6">
                <div className="delivery-pill"><i className="fa fa-amazon text-warning"></i> Private AWS S3</div>
              </div>
              <div className="col-6">
                <div className="delivery-pill"><i className="fa fa-snowflake-o text-info"></i> Snowflake Share</div>
              </div>
              <div className="col-6">
                <div className="delivery-pill"><i className="fa fa-cloud text-primary"></i> BigQuery Hub</div>
              </div>
              <div className="col-6">
                <div className="delivery-pill"><i className="fa fa-plug text-success"></i> REST Webhooks</div>
              </div>
              <div className="col-6">
                <div className="delivery-pill"><i className="fa fa-file-excel-o text-emerald"></i> CSV / Parquet</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Step Data Hygiene & Waterfall Verification Pipeline */}
      <div id="pipeline" className="pt-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
          <div>
            <span className="section-eyebrow">Quality Assurance Architecture</span>
            <h3 className="fw-bold h3 mb-0">5-Step Data Hygiene &amp; Waterfall Verification Pipeline</h3>
          </div>
          <span className="badge bg-dark text-white px-3 py-2 rounded-pill mt-2 mt-md-0">
            <i className="fa fa-filter text-info me-1"></i> 99.4% Guaranteed Field Accuracy
          </span>
        </div>

        <div className="row g-3">
          <div className="col-md-6 col-lg">
            <div className="pipeline-step">
              <span className="step-number">01</span>
              <h5 className="fw-bold h6">Fuzzy Deduplication</h5>
              <p className="text-muted small mb-0">Normalizes domains, legal suffixes (Inc, Ltd, GmbH), and LinkedIn URNs to eliminate duplicate records before enrichment.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg">
            <div className="pipeline-step">
              <span className="step-number">02</span>
              <h5 className="fw-bold h6">SMTP / MX Handshake</h5>
              <p className="text-muted small mb-0">Multi-node DNS/MX record resolution and non-intrusive SMTP server pings confirm active mailbox existence in real time.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg">
            <div className="pipeline-step">
              <span className="step-number">03</span>
              <h5 className="fw-bold h6">Catch-All Risk Scoring</h5>
              <p className="text-muted small mb-0">Proprietary AI pattern modeling validates accept-all domains via historical bounce telemetry and syntax probability.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg">
            <div className="pipeline-step">
              <span className="step-number">04</span>
              <h5 className="fw-bold h6">Firmographic Cross-Check</h5>
              <p className="text-muted small mb-0">Triangulates headcount, revenue band, NAICS/SIC codes, and tech stack across 3+ independent intelligence sources.</p>
            </div>
          </div>
          <div className="col-md-12 col-lg">
            <div className="pipeline-step border-success">
              <span className="step-number" style={{ background: 'var(--emerald-600)' }}>05</span>
              <h5 className="fw-bold h6">Suppression Scrubbing</h5>
              <p className="text-muted small mb-0">Final scrub against spam traps, role accounts, client exclusion lists, and GDPR/CCPA opt-out registries prior to export.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
 </div>);
};

export default DCSSSection;