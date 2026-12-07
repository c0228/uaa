import React from "react";
import { Card } from "e-ui-react";
import './index.css';

const data = [{
    tag: '01 // Firmographic Core',
    title: 'US Business Database',
    desc: (<>Comprehensive firmographic records covering US corporations, LLCs, partnerships, and branch locations.
            Ideal for Total Addressable Market (TAM) sizing and CRM account enrichment.</>),
    list:[(<>Legal business name, DBA trade names, and corporate website domain</>),
        (<>Headquarters vs. branch location indicators and parent linkage</>),
        (<>Employee count ranges and estimated annual revenue tiers</>),
        (<>Year established and public vs. private ownership status</>)
    ]
},{
    tag: '02 // Commercial Channels',
    title: 'Business Contact Data',
    desc: (<>Structured corporate communication channels associated strictly with business entities and professional 
                roles — never personal consumer records.</>),
    list:[(<>Work email addresses aligned to verified corporate domains</>),
        (<>Main switchboard numbers and direct corporate desk lines</>),
        (<>USPS-standardized mailing addresses with ZIP+4</>),
        (<>Corporate social profile URLs for multi-channel outreach</>)
    ]
},{
    tag: '03 // Buying Committee Mapping',
    title: 'Professional Decision-Maker Data',
    desc: (<>Target specific stakeholders within American organizations by standardized job level, 
        department function, and operational responsibility.</>),
    list:[(<>Seniority tiers: C-Level, VP, SVP, Director, Manager, and Owner</>),
        (<>Departments: IT, Finance, HR, Operations, Sales, Marketing, Legal</>),
        (<>Normalized job titles for consistent CRM segmentation</>),
        (<>Multi-contact mapping per account for enterprise ABM</>)]
},{
    tag: '04 // Vertical Segmentation',
    title: 'Industry-Specific Prospect Lists',
    desc: (<>Curated B2B datasets indexed by official US federal classification taxonomies so your 
        team can target niche commercial verticals with precision.</>),
    list:[(<>2-digit through 6-digit NAICS industry classification codes</>),
        (<>4-digit Standard Industrial Classification (SIC) mapping</>),
        (<>Sub-vertical filtering for manufacturing, healthcare, SaaS, and logistics</>),
        (<>Exclusion of non-target commercial categories</>)]
},{
    tag: '05 // Regional & Territory Intelligence',
    title: 'Geographic Business Data',
    desc: (<>Align field sales territories, regional franchises, and localized marketing campaigns 
        with granular American geographic boundaries.</>),
    list:[(<>Filter by US State, County, City, or 5-digit ZIP code</>),
        (<>Metropolitan Statistical Area (MSA) and DMA groupings</>),
        (<>Multi-state regional clusters (Northeast, Midwest, Sunbelt, Pacific)</>),
        (<>Latitude/longitude geocoding for territory mapping tools</>)]
},{
    tag: '06 // Managed Data Pipelines',
    title: 'Custom Data-as-a-Service (DaaS) Solutions',
    desc: (<>Bespoke dataset curation, CRM hygiene audits, and scheduled recurring feeds engineered 
        around your organization’s exact Ideal Customer Profile (ICP).</>),
    list:[(<>Custom schema mapping to match Salesforce, HubSpot, or Dynamics</>),
        (<>Scheduled quarterly or monthly refresh extracts</>),
        (<>Account list appending and missing-field enrichment</>),
        (<>Delivered in CSV, XLSX, JSON, or Parquet formats</>)]
}];

const CoreCapabilities = () =>{
 const CapacityCard = ({ tag, title, desc, list }) =>{
    return (<div className="col-md-4 mb-3">
        <Card padding={15} style={{ minHeight:'62vh' }}>
        <div><span className="card-tag">{tag}</span></div>
        <h3><b>{title}</b></h3>
        <p>{desc}</p>
        <ul className="card-list">
            {list?.map((l,i)=>{
                return (<li key={i}>{l}</li>);
            })}
        </ul>
    </Card>
    </div>);
 };
 return (<section className="section bg-surface">
      <div className="container-fluid pt-5">
        <div className="section-header">
            <span className="d-inline-block text-uppercase fw-semibold text-primary small mb-2" style={{ letterSpacing: '0.05em' }}>
                Core Capabilities
            </span>
          <h2 className="fw-bold mb-3">Enterprise Data-as-a-Service Built for US Go-To-Market Teams</h2>
          <p className="lead text-secondary">
            Access modular, schema-consistent datasets covering US commercial establishments, functional leadership roles, and regional market segments.
          </p>
        </div>
    </div>

    <div className="container-fluid">
        <div className="row">
            {data?.map((d,i)=>{
                return (<CapacityCard tag={d?.tag} title={d?.title} desc={d?.desc} list={d?.list} />);
            })}
        </div>
    </div>

 </section>);
};

export default CoreCapabilities;