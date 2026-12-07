import React from "react";
import './index.css';

const StandardRecords = () =>{
 return (<section className="py-5 bg-light">
  <div className="container-fluid px-4 px-lg-5">
    
    {/* Section Header */}
    <div className="mb-4 mb-lg-3">
      <span className="d-inline-block text-uppercase fw-semibold text-primary small mb-2" style={{ letterSpacing: '0.05em' }}>
        Technical Data Dictionary
      </span>
      <h2 className="fw-bold mb-3">Standardized Record Attributes</h2>
      <p className="lead text-secondary">
        Every dataset follows a uniform, strongly typed schema to streamline ingestion into your CRM, marketing automation platform, or data warehouse.
      </p>
    </div>

    {/* Table Wrapper */}
    <div className="table-responsive">
      <table className="table">
        <thead className="table-dark">
          <tr>
            <th scope="col" className="py-3 ps-4 text-uppercase small fw-semibold text-white">Field Name</th>
            <th scope="col" className="py-3 text-uppercase small fw-semibold text-white">Category</th>
            <th scope="col" className="py-3 text-uppercase small fw-semibold text-white">Data Type</th>
            <th scope="col" className="py-3 pe-4 text-uppercase small fw-semibold text-white">US Market Specification &amp; Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="ps-4 fw-bold text-dark">company_legal_name</td>
            <td>Firmographic</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">Registered US entity name (e.g., <em className="text-muted">Apex Logistics Group Inc.</em>)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">corporate_domain</td>
            <td>Firmographic</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">Primary corporate web domain (e.g., <em className="text-muted">apexlogisticsus.com</em>)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">naics_6_code</td>
            <td>Classification</td>
            <td><span className="badge bg-secondary font-monospace">CHAR(6)</span></td>
            <td className="pe-4">Official 6-digit US NAICS code (e.g., <em className="text-muted">484121</em> – General Freight Trucking)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">sic_4_code</td>
            <td>Classification</td>
            <td><span className="badge bg-secondary font-monospace">CHAR(4)</span></td>
            <td className="pe-4">4-digit SIC code (e.g., <em className="text-muted">4213</em> – Trucking, Except Local)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">employee_range</td>
            <td>Sizing</td>
            <td><span className="badge bg-secondary font-monospace">ENUM</span></td>
            <td className="pe-4">Standardized headcount tier (e.g., <em className="text-muted">10–49</em>, <em className="text-muted">50–249</em>, <em className="text-muted">250–999</em>, <em className="text-muted">1,000+</em>)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">revenue_tier_usd</td>
            <td>Sizing</td>
            <td><span className="badge bg-secondary font-monospace">ENUM</span></td>
            <td className="pe-4">Estimated annual USD revenue band (e.g., <em className="text-muted">$10M–$25M</em>, <em className="text-muted">$25M–$50M</em>)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">street_address</td>
            <td>Geographic</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">USPS CASS-standardized street address and suite number</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">city_state_zip</td>
            <td>Geographic</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">US City, 2-letter State abbreviation, and 5-digit ZIP (e.g., <em className="text-muted">Dallas, TX 75201</em>)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">contact_full_name</td>
            <td>Decision-Maker</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">First and last name of corporate stakeholder</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">job_title_normalized</td>
            <td>Decision-Maker</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">Standardized role & seniority (e.g., <em className="text-muted">VP of Information Technology</em>)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">business_email</td>
            <td>Contact</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">Corporate domain work email address (commercial B2B only)</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">business_phone</td>
            <td>Contact</td>
            <td><span className="badge bg-secondary font-monospace">STRING</span></td>
            <td className="pe-4">10-digit NANP US business telephone number (+1 XXX-XXX-XXXX)</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</section>);
};

export default StandardRecords;