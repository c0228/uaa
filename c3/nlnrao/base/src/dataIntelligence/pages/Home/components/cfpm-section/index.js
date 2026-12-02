import React, { useState } from 'react';
import { CATEGORIES, CategoryData } from './data.js';
import './index.css';

const CFPMSection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredTools =
    activeTab === 'all'
      ? CategoryData
      : CategoryData.filter((item) => item.category === activeTab);

  const ToolCategory = ({ number, data }) => {
    const kpiKeys = Object.keys(data?.kpis || {});
    const progressClasses = ['metric-fill-acc', 'metric-fill-spd', 'metric-fill-imp'];

    return (
      <div className={`col-sm-6 col-lg-4 col-xl-3 tool-item cat-${data?.category}`}>
        <div className="tool-card">
          <div>
            <div className="d-flex align-items-center gap-2">
              <div
                className="tool-logo-badge"
                style={{ backgroundColor: data?.logo?.backgroundColor }}
              >
                {data?.logo?.svg}
              </div>
              <div>
                <h5 className="fw-bold h6 mb-0">
                  {number}. {data?.title}
                </h5>
                <span className={`cat-tag tag-${data?.category}`}>
                  {data?.categoryLabel}
                </span>
              </div>
            </div>
            <p className="tool-role-text">{data?.desc}</p>
          </div>

          <div>
            {kpiKeys.map((dataKey, kpiIdx) => {
              const dataValue = data?.kpis?.[dataKey];
              return (
                <div key={dataKey} className="metric-row">
                  <div className="metric-header">
                    <span>{dataKey}</span>
                    <span>{dataValue}</span>
                  </div>
                  <div className="metric-track">
                    <div
                      className={progressClasses[kpiIdx % progressClasses.length]}
                      style={{ width: dataValue }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="tools-directory" className="section-padding">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-eyebrow">Transparent Tool Utilization &amp; Benchmarks</span>
          <h2 className="fw-bold display-6 mb-3">Our 150-Tool Data Intelligence Ecosystem</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '760px' }}>
            Filter by intelligence discipline below to inspect every single platform we orchestrate,
            how we utilize it inside our waterfall workflows, and its live production benchmark metrics.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="filter-tabs-bar" role="tablist" aria-label="Filter 150 Data Intelligence Tools">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(cat.id)}
                className={`filter-tab-label border-0 ${isActive ? 'active' : ''}`}
                style={
                  isActive
                    ? { backgroundColor: '#0F172A', color: '#FFFFFF', borderColor: '#0F172A' }
                    : undefined
                }
              >
                <i className={`fa ${cat.icon}`}></i> {cat.label}{' '}
                <span className="count-chip">{cat.count}</span>
              </button>
            );
          })}
        </div>

        {/* 150 TOOLS GRID */}
        <div className="row g-3 tools-grid">
          {filteredTools.map((data) => {
            // Preserve original 1–150 index even when filtered
            const originalNumber = CategoryData.indexOf(data) + 1;
            return <ToolCategory key={data.title} number={originalNumber} data={data} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default CFPMSection;