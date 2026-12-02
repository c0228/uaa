import React from "react";
import './index.css';

const Footer = () =>{
 return (<div>
    <footer>
    <div className="container-fluid">
      <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
        <div className="col-lg-5">
          <div className="d-flex align-items-center gap-2 mb-3">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="36" height="36" rx="9" fill="#2563EB"/>
              <path d="M10 25V11L18 21V11" stroke="white" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="25" cy="14" r="3" fill="#10B981"/>
              <path d="M25 19V25" stroke="#93C5FD" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
            <span className="brand-font fw-bold text-white fs-5">Data Intelligence</span>
          </div>
          <p className="small mb-3">
            Enterprise B2B Customer Data Intelligence, Waterfall Enrichment, and Compliant Data Engineering powered by 150+ specialized intelligence platforms.
          </p>
          <div className="d-flex flex-wrap gap-2">
            <span className="badge bg-dark border border-secondary text-light">ISO/IEC 27001</span>
            <span className="badge bg-dark border border-secondary text-light">SOC 2 Type II</span>
            <span className="badge bg-dark border border-secondary text-light">GDPR Article 6 Compliant</span>
            <span className="badge bg-dark border border-secondary text-light">CCPA/CPRA Verified</span>
          </div>
        </div>

        <div className="col-lg-4"></div>

        <div className="col-6 col-lg-3">
          <h6 className="text-white fw-bold mb-3">Enterprise Data Desk</h6>
          <ul className="list-unstyled small d-flex flex-column gap-2">
            <li><i className="fa fa-envelope-o text-white me-2"></i> me@nellutlalnrao.com</li>
            <li><i className="fa fa-server text-white me-2"></i> <b><u>Delivery</u>:</b> AWS S3 | Snowflake | SFTP | CSV</li>
          </ul>
        </div>
      </div>

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small">
        <span>&copy; 2026 Data Intelligence Inc. All rights reserved.</span>
      </div>
    </div>
  </footer>
 </div>);
};

export default Footer;