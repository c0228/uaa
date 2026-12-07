import React from "react";

const GeoSegment = () =>{
 return (<section className="py-5 bg-light">
  <div className="container">

    {/* Section Header */}
    <div className="mb-4 mb-lg-5">
      <span className="d-inline-block text-uppercase fw-semibold text-primary small mb-2" style={{ letterSpacing: '0.05em' }}>
        Geographic Segmentation
      </span>
      <h2 className="fw-bold mb-3">US Regional & Metropolitan Coverage Matrix</h2>
      <p className="lead text-secondary mb-0">
        Combine industry NAICS codes with US Census regions, state boundaries, or Metropolitan Statistical Areas (MSAs) to align with your field and inside sales territories.
      </p>
    </div>

    {/* Table Wrapper */}
    <div className="table-responsive bg-white">
      <table className="table" style={{ marginBottom:'0px' }}>
        <thead className="table-dark">
          <tr>
            <th scope="col" className="py-3 ps-4 text-uppercase small fw-semibold text-white">US Region</th>
            <th scope="col" className="py-3 text-uppercase small fw-semibold text-white">Key States Covered</th>
            <th scope="col" className="py-3 text-uppercase small fw-semibold text-white">Major Commercial MSAs</th>
            <th scope="col" className="py-3 pe-4 text-uppercase small fw-semibold text-white">Dominant B2B Sectors</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="ps-4 fw-bold text-dark">Northeast</td>
            <td className="text-secondary font-monospace small">NY, NJ, PA, MA, CT, NH, ME, RI, VT</td>
            <td className="text-secondary">New York-Newark, Boston-Cambridge, Philadelphia, Pittsburgh</td>
            <td className="pe-4 text-dark">Financial Services, Biotech, Enterprise SaaS, Legal</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">Midwest</td>
            <td className="text-secondary font-monospace small">IL, OH, MI, IN, WI, MN, MO, IA, KS, NE</td>
            <td className="text-secondary">Chicago, Minneapolis-St. Paul, Detroit, Columbus, Indianapolis</td>
            <td className="pe-4 text-dark">Manufacturing, Agribusiness, Healthcare, Supply Chain</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">South & Sunbelt</td>
            <td className="text-secondary font-monospace small">TX, FL, GA, NC, VA, TN, SC, AL, LA, OK</td>
            <td className="text-secondary">Dallas-Fort Worth, Houston, Atlanta, Miami, Charlotte, Austin</td>
            <td className="pe-4 text-dark">Energy, Logistics, Commercial Construction, FinTech</td>
          </tr>
          <tr>
            <td className="ps-4 fw-bold text-dark">West & Pacific</td>
            <td className="text-secondary font-monospace small">CA, WA, CO, AZ, OR, UT, NV, ID, NM</td>
            <td className="text-secondary">San Francisco Bay Area, Los Angeles, Seattle, Denver, Phoenix</td>
            <td className="pe-4 text-dark">Cloud & AI Software, Aerospace, Semiconductors, Clean Energy</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</section>);
};

export default GeoSegment;