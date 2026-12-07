import React from 'react';

const Badge = ({ bg, shape = 'circle', color, text, path }) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    {shape === 'circle' ? (
      <circle cx="12" cy="12" r="9" fill={color} />
    ) : (
      <rect x="3" y="3" width="18" height="18" rx="4" fill={color} />
    )}
    {path && path}
    {text && (
      <text x="50%" y="15.5" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">
        {text}
      </text>
    )}
  </svg>
);

export const CATEGORIES = [
  { id: 'all', label: 'All Tools', icon: 'fa-th', count: 150 },
  { id: 'enrichment', label: 'Contact & B2B Enrichment', icon: 'fa-address-book-o', count: 25 },
  { id: 'scraping', label: 'Web Scraping & Extraction', icon: 'fa-code', count: 25 },
  { id: 'intent', label: 'Buyer Intent & Technographics', icon: 'fa-bullseye', count: 25 },
  { id: 'verification', label: 'Email & Phone Verification', icon: 'fa-check-circle-o', count: 25 },
  { id: 'financial', label: 'Company, Financial & Trade Intel', icon: 'fa-building-o', count: 25 },
  { id: 'analytics', label: 'Social, SEO & Market Analytics', icon: 'fa-line-chart', count: 25 }
];

export const CategoryData = [
  // ================= 1. CONTACT & B2B ENRICHMENT (1–25) =================
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#2563EB" path={<path d="M12 6L16 17H8L12 6Z" fill="#FFF" />} />, backgroundColor: '#EFF6FF' },
    title: 'Apollo.io',
    desc: 'Primary B2B decision-maker discovery across 275M+ contacts with title and seniority mapping.',
    kpis: { 'Match Accuracy': '96.4%', 'Throughput Speed': '98%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#DC2626" text="ZI" />, backgroundColor: '#FEF2F2' },
    title: 'ZoomInfo',
    desc: 'North American enterprise org-chart hierarchies, direct-dial mobile numbers, and reporting lines.',
    kpis: { 'Match Accuracy': '97.8%', 'Throughput Speed': '94%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#059669" text="CL" />, backgroundColor: '#ECFDF5' },
    title: 'Clay',
    desc: 'Central waterfall orchestration engine chaining multi-provider lookups and AI research agents.',
    kpis: { 'Match Accuracy': '99.1%', 'Throughput Speed': '95%', 'Enrichment Impact': '99%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#3B82F6" path={<circle cx="12" cy="12" r="4" fill="#FFF" />} />, backgroundColor: '#EFF6FF' },
    title: 'Clearbit',
    desc: 'Real-time domain-to-company firmographic resolution, sub-industry taxonomy, and IP intelligence.',
    kpis: { 'Match Accuracy': '97.2%', 'Throughput Speed': '99%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#7C3AED" text="LU" />, backgroundColor: '#F5F3FF' },
    title: 'Lusha',
    desc: 'High-precision direct mobile phone extraction for C-suite and VP buyers in US & EMEA.',
    kpis: { 'Match Accuracy': '95.6%', 'Throughput Speed': '96%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#4F46E5" text="CG" />, backgroundColor: '#EEF2FF' },
    title: 'Cognism',
    desc: 'Diamond Data® phone-verified European and UK mobile numbers with strict GDPR/TPS scrubbing.',
    kpis: { 'Match Accuracy': '98.3%', 'Throughput Speed': '92%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#0284C7" text="RR" />, backgroundColor: '#EFF6FF' },
    title: 'RocketReach',
    desc: 'Secondary waterfall fallback for hard-to-find engineering, academic, and healthcare executives.',
    kpis: { 'Match Accuracy': '94.5%', 'Throughput Speed': '95%', 'Enrichment Impact': '91%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#EA580C" text="HU" />, backgroundColor: '#FFF7ED' },
    title: 'Hunter.io',
    desc: 'Domain-wide corporate email pattern inference and public web source citation indexing.',
    kpis: { 'Match Accuracy': '96.1%', 'Throughput Speed': '99%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#6D28D9" text="SN" />, backgroundColor: '#F5F3FF' },
    title: 'Snov.io',
    desc: 'Bulk domain prospect extraction and multi-step corporate email discovery for SMB segments.',
    kpis: { 'Match Accuracy': '93.8%', 'Throughput Speed': '96%', 'Enrichment Impact': '89%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#10B981" text="DC" />, backgroundColor: '#ECFDF5' },
    title: 'Dropcontact',
    desc: '100% GDPR-compliant algorithmic email generation without relying on stored legacy databases.',
    kpis: { 'Match Accuracy': '95.9%', 'Throughput Speed': '91%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#1D4ED8" text="KP" />, backgroundColor: '#EFF6FF' },
    title: 'Kaspr',
    desc: 'Real-time European LinkedIn profile phone & email enrichment across 120M+ EU contacts.',
    kpis: { 'Match Accuracy': '94.2%', 'Throughput Speed': '95%', 'Enrichment Impact': '90%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#CA8A04" text="LI" />, backgroundColor: '#FEFCE8' },
    title: 'LeadIQ',
    desc: 'Job-change tracking and real-time champion movement alerts across enterprise accounts.',
    kpis: { 'Match Accuracy': '95.4%', 'Throughput Speed': '94%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#16A34A" text="PD" />, backgroundColor: '#F0FDF4' },
    title: 'People Data Labs',
    desc: 'Massive 1.5B+ person graph API for historical career trajectories, skills, and education.',
    kpis: { 'Match Accuracy': '96.8%', 'Throughput Speed': '99%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#2563EB" text="FC" />, backgroundColor: '#EFF6FF' },
    title: 'FullContact',
    desc: 'Identity resolution graph linking hashed emails, social handles, and fragmented CRM records.',
    kpis: { 'Match Accuracy': '94.7%', 'Throughput Speed': '97%', 'Enrichment Impact': '91%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#E11D48" text="SM" />, backgroundColor: '#FFF1F2' },
    title: 'Seamless.AI',
    desc: 'Live search-engine contact discovery for US mid-market sales and marketing leaders.',
    kpis: { 'Match Accuracy': '92.4%', 'Throughput Speed': '95%', 'Enrichment Impact': '88%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#0369A1" text="UL" />, backgroundColor: '#F0F9FF' },
    title: 'UpLead',
    desc: 'Pre-verified B2B contact feeds filtered by 50+ firmographic and technographic attributes.',
    kpis: { 'Match Accuracy': '95.2%', 'Throughput Speed': '93%', 'Enrichment Impact': '90%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#5B21B6" text="DZ" />, backgroundColor: '#F5F3FF' },
    title: 'Datanyze',
    desc: 'Technographic-triggered decision-maker contact matching for SaaS displacement campaigns.',
    kpis: { 'Match Accuracy': '93.1%', 'Throughput Speed': '92%', 'Enrichment Impact': '89%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#047857" text="FM" />, backgroundColor: '#ECFDF5' },
    title: 'Findymail',
    desc: 'Automated Sales Navigator & Apollo export enrichment with built-in SMTP validation.',
    kpis: { 'Match Accuracy': '97.6%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#1E40AF" text="PR" />, backgroundColor: '#EFF6FF' },
    title: 'Prospeo',
    desc: 'High-yield LinkedIn URL-to-verified corporate email resolution in waterfall step 2.',
    kpis: { 'Match Accuracy': '96.9%', 'Throughput Speed': '97%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#C2410C" text="WZ" />, backgroundColor: '#FFF7ED' },
    title: 'Wiza',
    desc: 'Live LinkedIn Sales Navigator list extraction with instant personal & work email matching.',
    kpis: { 'Match Accuracy': '95.5%', 'Throughput Speed': '93%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#15803D" text="IC" />, backgroundColor: '#F0FDF4' },
    title: 'Icypeas',
    desc: 'Ultra-fast European corporate email discovery for non-standard domain naming conventions.',
    kpis: { 'Match Accuracy': '96.2%', 'Throughput Speed': '98%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#4338CA" text="FE" />, backgroundColor: '#EEF2FF' },
    title: 'FullEnrich',
    desc: 'Meta-aggregator querying 15+ premium contact vendors simultaneously in a single API call.',
    kpis: { 'Match Accuracy': '98.0%', 'Throughput Speed': '95%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#BE185D" text="SK" />, backgroundColor: '#FDF2F8' },
    title: 'Skrapp.io',
    desc: 'B2B company employee directory indexing and verified corporate email pattern matching.',
    kpis: { 'Match Accuracy': '93.7%', 'Throughput Speed': '94%', 'Enrichment Impact': '88%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge shape="rect" color="#2563EB" text="AF" />, backgroundColor: '#EFF6FF' },
    title: 'Anymail Finder',
    desc: 'Direct server-verified email matching strictly billing on 100% deliverable SMTP hits.',
    kpis: { 'Match Accuracy': '96.5%', 'Throughput Speed': '92%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'enrichment',
    categoryLabel: 'Contact Enrichment',
    logo: { svg: <Badge color="#0F172A" text="CO" />, backgroundColor: '#F8FAFC' },
    title: 'ContactOut',
    desc: 'Triple-verified personal & corporate emails plus direct dials for tech & finance executives.',
    kpis: { 'Match Accuracy': '96.7%', 'Throughput Speed': '94%', 'Enrichment Impact': '94%' }
  },

  // ================= 2. WEB SCRAPING & EXTRACTION (26–50) =================
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#7E22CE" text="PB" />, backgroundColor: '#F3E8FF' },
    title: 'Phantombuster',
    desc: 'Cloud automation phantoms extracting real-time social engagement, event attendees, and group members.',
    kpis: { 'Extraction Accuracy': '95.2%', 'Throughput Speed': '93%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#059669" text="AP" />, backgroundColor: '#ECFDF5' },
    title: 'Apify',
    desc: 'Serverless Actor clusters harvesting Google Maps, YellowPages, G2, and niche B2B directories at scale.',
    kpis: { 'Extraction Accuracy': '98.1%', 'Throughput Speed': '97%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#2563EB" text="BD" />, backgroundColor: '#EFF6FF' },
    title: 'Bright Data',
    desc: 'Enterprise residential & ASN proxy network enabling geo-accurate public web data collection across 195 countries.',
    kpis: { 'Extraction Accuracy': '99.2%', 'Throughput Speed': '99%', 'Enrichment Impact': '99%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#0284C7" text="OC" />, backgroundColor: '#F0F9FF' },
    title: 'Octoparse',
    desc: 'Cloud-scheduled pagination crawlers for e-commerce merchant catalogs and supplier portals.',
    kpis: { 'Extraction Accuracy': '95.4%', 'Throughput Speed': '92%', 'Enrichment Impact': '91%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#16A34A" text="SC" />, backgroundColor: '#F0FDF4' },
    title: 'Scrapy',
    desc: 'High-concurrency asynchronous Python crawling pipelines parsing millions of corporate domains daily.',
    kpis: { 'Extraction Accuracy': '98.7%', 'Throughput Speed': '99%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#1D4ED8" text="DB" />, backgroundColor: '#EFF6FF' },
    title: 'Diffbot',
    desc: 'Computer-vision & NLP knowledge graph converting unstructured news, press releases, and bios into JSON.',
    kpis: { 'Extraction Accuracy': '97.9%', 'Throughput Speed': '95%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#047857" text="PW" />, backgroundColor: '#ECFDF5' },
    title: 'Playwright',
    desc: 'Headless Chromium rendering farms extracting dynamic React/SPA pricing pages and career boards.',
    kpis: { 'Extraction Accuracy': '98.5%', 'Throughput Speed': '91%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#0D9488" text="PP" />, backgroundColor: '#F0FDFA' },
    title: 'Puppeteer',
    desc: 'Automated DOM inspection and structured metadata harvesting across JavaScript-heavy SaaS portals.',
    kpis: { 'Extraction Accuracy': '97.4%', 'Throughput Speed': '90%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#EA580C" text="OX" />, backgroundColor: '#FFF7ED' },
    title: 'Oxylabs',
    desc: 'AI-powered SERP & e-commerce scraper APIs capturing real-time search rankings and marketplace SKUs.',
    kpis: { 'Extraction Accuracy': '98.9%', 'Throughput Speed': '98%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#4F46E5" text="ZY" />, backgroundColor: '#EEF2FF' },
    title: 'Zyte',
    desc: 'Automated anti-ban browser routing and structured product/article extraction APIs.',
    kpis: { 'Extraction Accuracy': '97.8%', 'Throughput Speed': '96%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#DC2626" text="FC" />, backgroundColor: '#FEF2F2' },
    title: 'Firecrawl',
    desc: 'LLM-ready Markdown website crawler converting entire corporate domains into clean AI training/analysis context.',
    kpis: { 'Extraction Accuracy': '98.2%', 'Throughput Speed': '97%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#0F172A" text="BR" />, backgroundColor: '#F8FAFC' },
    title: 'Browse AI',
    desc: 'No-code change-detection monitors alerting on competitor pricing shifts and leadership team page updates.',
    kpis: { 'Extraction Accuracy': '94.8%', 'Throughput Speed': '92%', 'Enrichment Impact': '91%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#6D28D9" text="TH" />, backgroundColor: '#F5F3FF' },
    title: 'TexAu',
    desc: 'Multi-channel growth automation workflows chaining social profile scraping with CRM webhooks.',
    kpis: { 'Extraction Accuracy': '93.9%', 'Throughput Speed': '94%', 'Enrichment Impact': '90%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#2563EB" text="CB" />, backgroundColor: '#EFF6FF' },
    title: 'Captain Data',
    desc: 'Enterprise B2B data orchestration pipelines automating LinkedIn, Google Maps, and Crunchbase extraction.',
    kpis: { 'Extraction Accuracy': '96.7%', 'Throughput Speed': '95%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#0369A1" text="SA" />, backgroundColor: '#F0F9FF' },
    title: 'ScraperAPI',
    desc: 'Automated proxy rotation, CAPTCHA solving, and HTML parsing for high-volume directory indexing.',
    kpis: { 'Extraction Accuracy': '97.5%', 'Throughput Speed': '98%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#15803D" text="SB" />, backgroundColor: '#F0FDF4' },
    title: 'ScrapingBee',
    desc: 'Headless browser API rendering dynamic JavaScript storefronts and local business listings.',
    kpis: { 'Extraction Accuracy': '97.1%', 'Throughput Speed': '96%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#B45309" text="SP" />, backgroundColor: '#FFFBEB' },
    title: 'SerpApi',
    desc: 'Real-time Google Search, Local Pack, Jobs, and News JSON feeds for market presence auditing.',
    kpis: { 'Extraction Accuracy': '99.4%', 'Throughput Speed': '99%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#1E40AF" text="DF" />, backgroundColor: '#EFF6FF' },
    title: 'DataForSEO',
    desc: 'High-throughput Google Maps, Business Profile, and SERP APIs powering local SMB lead generation.',
    kpis: { 'Extraction Accuracy': '98.8%', 'Throughput Speed': '99%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#7C3AED" text="BD" />, backgroundColor: '#F5F3FF' },
    title: 'Bardeen',
    desc: 'Browser-native AI scraping agents structuring niche directory tables directly into warehouse pipelines.',
    kpis: { 'Extraction Accuracy': '94.6%', 'Throughput Speed': '91%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#059669" text="IO" />, backgroundColor: '#ECFDF5' },
    title: 'Import.io',
    desc: 'Enterprise web data integration transforming retail and B2B catalog portals into normalized feeds.',
    kpis: { 'Extraction Accuracy': '96.3%', 'Throughput Speed': '93%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#BE185D" text="PH" />, backgroundColor: '#FDF2F8' },
    title: 'ParseHub',
    desc: 'Recursive nested-table extraction for multi-level government, association, and member directories.',
    kpis: { 'Extraction Accuracy': '94.9%', 'Throughput Speed': '90%', 'Enrichment Impact': '89%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#0D9488" text="WS" />, backgroundColor: '#F0FDFA' },
    title: 'WebScraper.io',
    desc: 'Sitemap-driven cloud scrapers harvesting paginated B2B distributor and dealer locators.',
    kpis: { 'Extraction Accuracy': '95.1%', 'Throughput Speed': '92%', 'Enrichment Impact': '90%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#4338CA" text="ZC" />, backgroundColor: '#EEF2FF' },
    title: 'ZenRows',
    desc: 'Anti-bot bypass and TLS fingerprint rotation for protected SaaS review and marketplace portals.',
    kpis: { 'Extraction Accuracy': '98.0%', 'Throughput Speed': '97%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge shape="rect" color="#C2410C" text="CF" />, backgroundColor: '#FFF7ED' },
    title: 'Crawl4AI',
    desc: 'Open-source LLM-friendly asynchronous web crawler extracting clean structured entities at scale.',
    kpis: { 'Extraction Accuracy': '97.6%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'scraping',
    categoryLabel: 'Web Scraping',
    logo: { svg: <Badge color="#0F172A" text="JN" />, backgroundColor: '#F8FAFC' },
    title: 'Jina Reader',
    desc: 'Instant URL-to-clean-text extraction API feeding real-time company news into AI scoring models.',
    kpis: { 'Extraction Accuracy': '98.3%', 'Throughput Speed': '99%', 'Enrichment Impact': '96%' }
  },

  // ================= 3. BUYER INTENT & TECHNOGRAPHICS (51–75) =================
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#0284C7" text="BW" />, backgroundColor: '#F0F9FF' },
    title: 'BuiltWith',
    desc: 'Deep website technology profiling tracking 85,000+ frameworks, CRMs, payment gateways, and ad pixels.',
    kpis: { 'Signal Precision': '98.4%', 'Throughput Speed': '98%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#4F46E5" text="WP" />, backgroundColor: '#EEF2FF' },
    title: 'Wappalyzer',
    desc: 'Real-time tech-stack fingerprinting identifying CMS, e-commerce platforms, and analytics tools.',
    kpis: { 'Signal Precision': '97.2%', 'Throughput Speed': '99%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#DC2626" text="6S" />, backgroundColor: '#FEF2F2' },
    title: '6sense',
    desc: 'Dark-funnel account intent scoring identifying enterprises actively researching target software categories.',
    kpis: { 'Signal Precision': '96.9%', 'Throughput Speed': '94%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#EA580C" text="BM" />, backgroundColor: '#FFF7ED' },
    title: 'Bombora',
    desc: 'Company Surge® B2B intent co-op tracking content consumption spikes across 5,000+ publisher sites.',
    kpis: { 'Signal Precision': '96.5%', 'Throughput Speed': '95%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#16A34A" text="DM" />, backgroundColor: '#F0FDF4' },
    title: 'Demandbase',
    desc: 'Account-based intent & buying-group engagement signals for enterprise target account lists.',
    kpis: { 'Signal Precision': '96.1%', 'Throughput Speed': '93%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#E11D48" text="G2" />, backgroundColor: '#FFF1F2' },
    title: 'G2 Buyer Intent',
    desc: 'Bottom-of-funnel category comparison and competitor profile view signals from active software buyers.',
    kpis: { 'Signal Precision': '98.7%', 'Throughput Speed': '96%', 'Enrichment Impact': '99%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#2563EB" text="HG" />, backgroundColor: '#EFF6FF' },
    title: 'HG Insights',
    desc: 'Enterprise IT spend, contract renewal dates, and backend cloud/ERP installation intelligence.',
    kpis: { 'Signal Precision': '97.5%', 'Throughput Speed': '92%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#7C3AED" text="RB" />, backgroundColor: '#F5F3FF' },
    title: 'RB2B',
    desc: 'Person-level US website visitor deanonymization resolving anonymous traffic to LinkedIn profiles.',
    kpis: { 'Signal Precision': '94.8%', 'Throughput Speed': '98%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#0D9488" text="VL" />, backgroundColor: '#F0FDFA' },
    title: 'Vector',
    desc: 'Contact-level ad & web intent tracking revealing individual researchers before form submission.',
    kpis: { 'Signal Precision': '95.3%', 'Throughput Speed': '97%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#059669" text="WP" />, backgroundColor: '#ECFDF5' },
    title: 'Warmly',
    desc: 'Multi-signal visitor identification combining IP, cookie graph, and CRM intent triggers.',
    kpis: { 'Signal Precision': '94.9%', 'Throughput Speed': '96%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#1D4ED8" text="LF" />, backgroundColor: '#EFF6FF' },
    title: 'Leadfeeder',
    desc: 'Company-level reverse IP resolution surfacing high-intent B2B organizations browsing pricing pages.',
    kpis: { 'Signal Precision': '95.7%', 'Throughput Speed': '98%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#B45309" text="AL" />, backgroundColor: '#FFFBEB' },
    title: 'Albacross',
    desc: 'European B2B website visitor identification and account intent scoring across EMEA traffic.',
    kpis: { 'Signal Precision': '94.6%', 'Throughput Speed': '97%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#6D28D9" text="CM" />, backgroundColor: '#F5F3FF' },
    title: 'Common Room',
    desc: 'Developer & community signal aggregation across GitHub, Slack, Discord, and LinkedIn activity.',
    kpis: { 'Signal Precision': '97.1%', 'Throughput Speed': '95%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#047857" text="UN" />, backgroundColor: '#ECFDF5' },
    title: 'Unify',
    desc: 'Automated intent-to-outreach triggers combining hiring spikes, tech installs, and web visits.',
    kpis: { 'Signal Precision': '96.2%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#0369A1" text="US" />, backgroundColor: '#F0F9FF' },
    title: 'UserGems',
    desc: 'Automated tracking of past champions, closed-lost buyers, and key personas changing companies.',
    kpis: { 'Signal Precision': '98.1%', 'Throughput Speed': '95%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#4338CA" text="CS" />, backgroundColor: '#EEF2FF' },
    title: 'Champify',
    desc: 'CRM relationship-graph monitoring flagging alumni executive hires at target enterprise accounts.',
    kpis: { 'Signal Precision': '97.4%', 'Throughput Speed': '94%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#BE185D" text="SN" />, backgroundColor: '#FDF2F8' },
    title: 'Snitcher',
    desc: 'High-accuracy corporate IP-to-domain identification for anonymous B2B web sessions.',
    kpis: { 'Signal Precision': '95.0%', 'Throughput Speed': '98%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#0F172A" text="SL" />, backgroundColor: '#F8FAFC' },
    title: 'Slintel',
    desc: 'Technographic contract-expiry intelligence and buying-power scores across mid-market firms.',
    kpis: { 'Signal Precision': '94.3%', 'Throughput Speed': '93%', 'Enrichment Impact': '91%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#2563EB" text="TT" />, backgroundColor: '#EFF6FF' },
    title: 'TechTarget Priority',
    desc: 'Opt-in enterprise IT buyer intent feeds from active technology evaluation downloads.',
    kpis: { 'Signal Precision': '96.8%', 'Throughput Speed': '91%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#15803D" text="TP" />, backgroundColor: '#F0FDF4' },
    title: 'TrustRadius Intent',
    desc: 'Verified enterprise software reviewer comparison signals and category shortlist alerts.',
    kpis: { 'Signal Precision': '97.3%', 'Throughput Speed': '94%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#C2410C" text="PT" />, backgroundColor: '#FFF7ED' },
    title: 'PredictLeads',
    desc: 'Structured news-event extraction capturing new product launches, partnerships, and expansions.',
    kpis: { 'Signal Precision': '96.6%', 'Throughput Speed': '97%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#5B21B6" text="TK" />, backgroundColor: '#F5F3FF' },
    title: 'TheirStack',
    desc: 'Job-posting technographic mining revealing internal tech stacks from live engineering job descriptions.',
    kpis: { 'Signal Precision': '98.5%', 'Throughput Speed': '97%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#0284C7" text="SA" />, backgroundColor: '#F0F9FF' },
    title: 'Sumble',
    desc: 'Organizational tech-stack depth and team-level tool adoption graphs derived from public footprints.',
    kpis: { 'Signal Precision': '97.7%', 'Throughput Speed': '95%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge shape="rect" color="#059669" text="TR" />, backgroundColor: '#ECFDF5' },
    title: 'Trigify',
    desc: 'Social engagement & keyword-mention listening identifying buyers interacting with competitor posts.',
    kpis: { 'Signal Precision': '95.8%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'intent',
    categoryLabel: 'Buyer Intent & Tech',
    logo: { svg: <Badge color="#DC2626" text="SG" />, backgroundColor: '#FEF2F2' },
    title: 'Syft',
    desc: 'Custom AI signal agents scanning SEC filings, podcasts, and press releases for buying triggers.',
    kpis: { 'Signal Precision': '96.4%', 'Throughput Speed': '94%', 'Enrichment Impact': '95%' }
  },

  // ================= 4. EMAIL & PHONE VERIFICATION (76–100) =================
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#059669" text="ZB" />, backgroundColor: '#ECFDF5' },
    title: 'ZeroBounce',
    desc: 'Multi-layer SMTP handshake, spam-trap detection, and abuse-email scrubbing prior to delivery.',
    kpis: { 'Validation Accuracy': '99.6%', 'Throughput Speed': '98%', 'Deliverability Impact': '99%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#2563EB" text="NB" />, backgroundColor: '#EFF6FF' },
    title: 'NeverBounce',
    desc: 'Real-time bulk list hygiene eliminating hard bounces, syntax errors, and dead MX records.',
    kpis: { 'Validation Accuracy': '99.4%', 'Throughput Speed': '99%', 'Deliverability Impact': '98%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#7C3AED" text="MV" />, backgroundColor: '#F5F3FF' },
    title: 'MillionVerifier',
    desc: 'High-volume batch verification engine with dedicated catch-all server classification.',
    kpis: { 'Validation Accuracy': '99.2%', 'Throughput Speed': '99%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#0284C7" text="DB" />, backgroundColor: '#F0F9FF' },
    title: 'DeBounce',
    desc: 'Disposable email filtering, role-account flagging, and anti-greylisting SMTP verification.',
    kpis: { 'Validation Accuracy': '98.9%', 'Throughput Speed': '97%', 'Deliverability Impact': '96%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#16A34A" text="BR" />, backgroundColor: '#F0FDF4' },
    title: 'BriteVerify',
    desc: 'Enterprise real-time API validation for email, phone, and physical postal address standardization.',
    kpis: { 'Validation Accuracy': '99.1%', 'Throughput Speed': '98%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#EA580C" text="KB" />, backgroundColor: '#FFF7ED' },
    title: 'Kickbox',
    desc: 'Sendex™ deliverability scoring and ISP-aware verification protecting sender domain reputation.',
    kpis: { 'Validation Accuracy': '99.5%', 'Throughput Speed': '98%', 'Deliverability Impact': '99%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#4F46E5" text="EL" />, backgroundColor: '#EEF2FF' },
    title: 'EmailListVerify',
    desc: 'Domain health checks, catch-all detection, and syntax normalization for large outbound datasets.',
    kpis: { 'Validation Accuracy': '98.7%', 'Throughput Speed': '97%', 'Deliverability Impact': '95%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#0D9488" text="CL" />, backgroundColor: '#F0FDFA' },
    title: 'Clearout',
    desc: 'Guaranteed 98%+ deliverability verification with real-time catch-all confidence scoring.',
    kpis: { 'Validation Accuracy': '99.0%', 'Throughput Speed': '96%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#15803D" text="SC" />, backgroundColor: '#F0FDF4' },
    title: 'Scrubby',
    desc: 'Specialized catch-all email validator confirming inbox existence on accept-all corporate domains.',
    kpis: { 'Validation Accuracy': '98.4%', 'Throughput Speed': '91%', 'Deliverability Impact': '98%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#1E40AF" text="BO" />, backgroundColor: '#EFF6FF' },
    title: 'Bouncer',
    desc: 'GDPR-compliant EU-hosted email verification and toxicity scoring against known complainers.',
    kpis: { 'Validation Accuracy': '99.3%', 'Throughput Speed': '97%', 'Deliverability Impact': '98%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#DC2626" text="TW" />, backgroundColor: '#FEF2F2' },
    title: 'Twilio Lookup',
    desc: 'Carrier-level HLR/CNAM phone validation distinguishing active mobile lines from VoIP & landlines.',
    kpis: { 'Validation Accuracy': '99.7%', 'Throughput Speed': '99%', 'Deliverability Impact': '99%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#0369A1" text="NV" />, backgroundColor: '#F0F9FF' },
    title: 'Numverify',
    desc: 'Global E.164 phone number formatting, country-code parsing, and carrier line-type verification.',
    kpis: { 'Validation Accuracy': '98.8%', 'Throughput Speed': '99%', 'Deliverability Impact': '96%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#6D28D9" text="TL" />, backgroundColor: '#F5F3FF' },
    title: 'Telesign',
    desc: 'Global telecom intelligence and SIM-status verification ensuring active mobile reachability.',
    kpis: { 'Validation Accuracy': '99.4%', 'Throughput Speed': '98%', 'Deliverability Impact': '98%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#047857" text="VN" />, backgroundColor: '#ECFDF5' },
    title: 'Vonage Number Insight',
    desc: 'Real-time roaming, reachability, and ported-carrier identification across 200+ countries.',
    kpis: { 'Validation Accuracy': '99.2%', 'Throughput Speed': '97%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#B45309" text="EK" />, backgroundColor: '#FFFBEB' },
    title: 'Ekata',
    desc: 'Identity network cross-validating name, phone, email, and address linkage confidence.',
    kpis: { 'Validation Accuracy': '98.9%', 'Throughput Speed': '96%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#1D4ED8" text="LO" />, backgroundColor: '#EFF6FF' },
    title: 'Loqate',
    desc: 'Global postal address verification and geocoding across 245 countries and territories.',
    kpis: { 'Validation Accuracy': '99.5%', 'Throughput Speed': '98%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#059669" text="SM" />, backgroundColor: '#ECFDF5' },
    title: 'Smarty',
    desc: 'USPS CASS-certified address standardization and rooftop geocoding for direct-mail campaigns.',
    kpis: { 'Validation Accuracy': '99.8%', 'Throughput Speed': '99%', 'Deliverability Impact': '98%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#4338CA" text="MV" />, backgroundColor: '#EEF2FF' },
    title: 'Mailfloss',
    desc: 'Automated continuous CRM decay scrubbing removing departed employees every 30 days.',
    kpis: { 'Validation Accuracy': '98.6%', 'Throughput Speed': '95%', 'Deliverability Impact': '95%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#BE185D" text="VL" />, backgroundColor: '#FDF2F8' },
    title: 'Verifalia',
    desc: 'Multi-pass international email validation supporting IDN/Unicode domains and deep SMTP checks.',
    kpis: { 'Validation Accuracy': '99.1%', 'Throughput Speed': '96%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#0F172A" text="EM" />, backgroundColor: '#F8FAFC' },
    title: 'Emailable',
    desc: 'Sub-second API email verification with granular reason codes and free/role account tagging.',
    kpis: { 'Validation Accuracy': '99.2%', 'Throughput Speed': '99%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#16A34A" text="RE" />, backgroundColor: '#F0FDF4' },
    title: 'Reoon Email Verifier',
    desc: 'Deep Microsoft 365 & Google Workspace inbox verification without sending test emails.',
    kpis: { 'Validation Accuracy': '99.0%', 'Throughput Speed': '96%', 'Deliverability Impact': '97%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#C2410C" text="DN" />, backgroundColor: '#FFF7ED' },
    title: 'DNC Registry Scrub',
    desc: 'Automated Federal & State Do-Not-Call, TPS (UK), and Robinson List compliance filtering.',
    kpis: { 'Validation Accuracy': '99.9%', 'Throughput Speed': '99%', 'Deliverability Impact': '99%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#2563EB" text="HL" />, backgroundColor: '#EFF6FF' },
    title: 'HLR Lookup',
    desc: 'Live mobile network operator queries confirming active SIM registration before SMS/voice outreach.',
    kpis: { 'Validation Accuracy': '99.3%', 'Throughput Speed': '98%', 'Deliverability Impact': '98%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge shape="rect" color="#5B21B6" text="CL" />, backgroundColor: '#F5F3FF' },
    title: 'Cleanlist',
    desc: 'Canadian & North American NCOA move-update and duplicate household/business deduplication.',
    kpis: { 'Validation Accuracy': '98.8%', 'Throughput Speed': '95%', 'Deliverability Impact': '96%' }
  },
  {
    category: 'verification',
    categoryLabel: 'Verification & Hygiene',
    logo: { svg: <Badge color="#0D9488" text="OP" />, backgroundColor: '#F0FDFA' },
    title: 'OpenRefine & Dedupe',
    desc: 'Fuzzy-matching entity resolution eliminating near-duplicate company records across merged feeds.',
    kpis: { 'Validation Accuracy': '99.1%', 'Throughput Speed': '94%', 'Deliverability Impact': '98%' }
  },

  // ================= 5. COMPANY, FINANCIAL & TRADE INTEL (101–125) =================
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#1D4ED8" text="CB" />, backgroundColor: '#EFF6FF' },
    title: 'Crunchbase',
    desc: 'Venture funding rounds, investor syndicates, M&A transactions, and leadership changes for tech firms.',
    kpis: { 'Data Depth': '98.2%', 'Throughput Speed': '97%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#0F172A" text="PB" />, backgroundColor: '#F8FAFC' },
    title: 'PitchBook',
    desc: 'Institutional private-equity, venture valuations, cap-table intelligence, and private financials.',
    kpis: { 'Data Depth': '98.9%', 'Throughput Speed': '93%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#0284C7" text="DB" />, backgroundColor: '#F0F9FF' },
    title: 'Dun & Bradstreet',
    desc: 'D-U-N-S® Number corporate family trees, parent-subsidiary linkage, and commercial credit scores.',
    kpis: { 'Data Depth': '99.1%', 'Throughput Speed': '95%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#059669" text="OC" />, backgroundColor: '#ECFDF5' },
    title: 'OpenCorporates',
    desc: 'Official statutory company registry records covering 220M+ legal entities across 140 jurisdictions.',
    kpis: { 'Data Depth': '98.5%', 'Throughput Speed': '96%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#4F46E5" text="CH" />, backgroundColor: '#EEF2FF' },
    title: 'Companies House API',
    desc: 'Direct UK statutory filings, SIC codes, Persons with Significant Control (PSC), and annual accounts.',
    kpis: { 'Data Depth': '99.6%', 'Throughput Speed': '99%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#DC2626" text="ED" />, backgroundColor: '#FEF2F2' },
    title: 'SEC EDGAR',
    desc: 'Real-time 10-K, 10-Q, and 8-K public company filings, executive compensation, and risk disclosures.',
    kpis: { 'Data Depth': '99.8%', 'Throughput Speed': '98%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#0369A1" text="PJ" />, backgroundColor: '#F0F9FF' },
    title: 'Panjiva (S&P Global)',
    desc: 'Global bill-of-lading customs data mapping international importers, exporters, and HS-code volumes.',
    kpis: { 'Data Depth': '98.7%', 'Throughput Speed': '94%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#0D9488" text="IG" />, backgroundColor: '#F0FDFA' },
    title: 'ImportGenius',
    desc: 'US & Latin American maritime manifest intelligence revealing supplier-buyer trade relationships.',
    kpis: { 'Data Depth': '97.9%', 'Throughput Speed': '95%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#EA580C" text="TR" />, backgroundColor: '#FFF7ED' },
    title: 'Trademo',
    desc: 'Global supply-chain intelligence linking 100M+ shipment records to verified corporate decision-makers.',
    kpis: { 'Data Depth': '97.4%', 'Throughput Speed': '96%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#16A34A" text="VL" />, backgroundColor: '#F0FDF4' },
    title: 'Volza',
    desc: 'Export-import shipment tracking across 80+ countries with competitor pricing and port-of-entry analytics.',
    kpis: { 'Data Depth': '97.1%', 'Throughput Speed': '95%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#7C3AED" text="DL" />, backgroundColor: '#F5F3FF' },
    title: 'Dealroom.co',
    desc: 'European & global startup ecosystem intelligence, growth signals, and venture-backed firmographics.',
    kpis: { 'Data Depth': '97.6%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#2563EB" text="TX" />, backgroundColor: '#EFF6FF' },
    title: 'Tracxn',
    desc: 'Emerging sector taxonomy and private market intelligence across 3M+ high-growth global companies.',
    kpis: { 'Data Depth': '96.8%', 'Throughput Speed': '95%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#1E40AF" text="OR" />, backgroundColor: '#EFF6FF' },
    title: 'Orbis (Moody’s)',
    desc: 'Standardized global private company balance sheets, revenue estimates, and ultimate beneficial owners.',
    kpis: { 'Data Depth': '99.0%', 'Throughput Speed': '93%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#B45309" text="CS" />, backgroundColor: '#FFFBEB' },
    title: 'Creditsafe',
    desc: 'International business credit risk ratings, payment behavior (DBT), and county court judgments.',
    kpis: { 'Data Depth': '98.1%', 'Throughput Speed': '97%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#047857" text="EX" />, backgroundColor: '#ECFDF5' },
    title: 'Experian Business',
    desc: 'Commercial credit profiles, UCC filings, and small-business owner verification across North America.',
    kpis: { 'Data Depth': '98.4%', 'Throughput Speed': '96%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#6D28D9" text="CB" />, backgroundColor: '#F5F3FF' },
    title: 'CB Insights',
    desc: 'Mosaic growth health scores, patent activity, and enterprise technology market maps.',
    kpis: { 'Data Depth': '97.5%', 'Throughput Speed': '93%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#0F172A" text="CI" />, backgroundColor: '#F8FAFC' },
    title: 'S&P Capital IQ',
    desc: 'Institutional financial statements, M&A multiples, and executive board interlocks.',
    kpis: { 'Data Depth': '99.4%', 'Throughput Speed': '94%', 'Enrichment Impact': '98%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#15803D" text="ZA" />, backgroundColor: '#F0FDF4' },
    title: 'Zauba Corp & MCA',
    desc: 'Indian Ministry of Corporate Affairs director DIN records, paid-up capital, and charge filings.',
    kpis: { 'Data Depth': '98.8%', 'Throughput Speed': '96%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#0284C7" text="TF" />, backgroundColor: '#F0F9FF' },
    title: 'Tofler',
    desc: 'Structured Indian private limited financial ratios, revenue bands, and statutory auditor disclosures.',
    kpis: { 'Data Depth': '98.2%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#4338CA" text="GL" />, backgroundColor: '#EEF2FF' },
    title: 'GLEIF LEI Registry',
    desc: 'Global Legal Entity Identifier verification mapping cross-border corporate parent hierarchies.',
    kpis: { 'Data Depth': '99.7%', 'Throughput Speed': '99%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#BE185D" text="US" />, backgroundColor: '#FDF2F8' },
    title: 'USPTO & EPO Patents',
    desc: 'Patent grant and R&D filing velocity tracking innovation-heavy enterprise accounts.',
    kpis: { 'Data Depth': '99.3%', 'Throughput Speed': '97%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#C2410C" text="SG" />, backgroundColor: '#FFF7ED' },
    title: 'SAM.gov & TED',
    desc: 'US Federal & EU public procurement contract awards identifying active government contractors.',
    kpis: { 'Data Depth': '99.1%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#2563EB" text="OW" />, backgroundColor: '#EFF6FF' },
    title: 'Owler',
    desc: 'Competitive graph mapping rivals, estimated revenue, and crowdfunded leadership updates.',
    kpis: { 'Data Depth': '94.8%', 'Throughput Speed': '96%', 'Enrichment Impact': '91%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge shape="rect" color="#059669" text="CS" />, backgroundColor: '#ECFDF5' },
    title: 'Coresignal',
    desc: 'Fresh workforce headcount trends, department growth rates, and multi-source company datasets.',
    kpis: { 'Data Depth': '97.8%', 'Throughput Speed': '98%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'financial',
    categoryLabel: 'Corporate & Trade Intel',
    logo: { svg: <Badge color="#5B21B6" text="CR" />, backgroundColor: '#F5F3FF' },
    title: 'Crustdata',
    desc: 'Real-time employee headcount growth, Glassdoor rating shifts, and web traffic velocity feeds.',
    kpis: { 'Data Depth': '98.1%', 'Throughput Speed': '97%', 'Enrichment Impact': '97%' }
  },

  // ================= 6. SOCIAL, SEO & MARKET ANALYTICS (126–150) =================
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#EA580C" text="SR" />, backgroundColor: '#FFF7ED' },
    title: 'Semrush',
    desc: 'Domain organic/paid search visibility, PPC ad spend estimates, and keyword gap benchmarking.',
    kpis: { 'Analytical Precision': '98.5%', 'Throughput Speed': '98%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#2563EB" text="AH" />, backgroundColor: '#EFF6FF' },
    title: 'Ahrefs',
    desc: 'Domain Rating (DR), referring domain authority, and organic traffic valuation for account tiering.',
    kpis: { 'Analytical Precision': '98.7%', 'Throughput Speed': '98%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#1D4ED8" text="SW" />, backgroundColor: '#EFF6FF' },
    title: 'Similarweb',
    desc: 'Monthly website visits, traffic acquisition channels, bounce rates, and geographic visitor splits.',
    kpis: { 'Analytical Precision': '97.9%', 'Throughput Speed': '97%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#059669" text="SP" />, backgroundColor: '#ECFDF5' },
    title: 'SpyFu',
    desc: 'Historical Google Ads bidding history and competitor paid-search budget intelligence.',
    kpis: { 'Analytical Precision': '96.4%', 'Throughput Speed': '96%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#7C3AED" text="ST" />, backgroundColor: '#F5F3FF' },
    title: 'Sensor Tower',
    desc: 'Mobile app downloads, active user rankings, and SDK installations for iOS/Android publishers.',
    kpis: { 'Analytical Precision': '98.3%', 'Throughput Speed': '95%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#0284C7" text="DT" />, backgroundColor: '#F0F9FF' },
    title: 'data.ai (App Annie)',
    desc: 'App store monetization metrics, category market share, and consumer mobile engagement trends.',
    kpis: { 'Analytical Precision': '98.0%', 'Throughput Speed': '94%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#16A34A" text="SL" />, backgroundColor: '#F0FDF4' },
    title: 'Store Leads',
    desc: 'Deep e-commerce intelligence covering 12M+ Shopify, WooCommerce, and Magento stores with SKU counts.',
    kpis: { 'Analytical Precision': '99.1%', 'Throughput Speed': '99%', 'Enrichment Impact': '99%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#4F46E5" text="CL" />, backgroundColor: '#EEF2FF' },
    title: 'Charm.io',
    desc: 'Direct-to-consumer (DTC) brand growth scores, social follower velocity, and reseller footprints.',
    kpis: { 'Analytical Precision': '97.5%', 'Throughput Speed': '96%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#DC2626" text="BW" />, backgroundColor: '#FEF2F2' },
    title: 'Brandwatch',
    desc: 'Social sentiment analysis, brand share-of-voice, and consumer conversation clustering.',
    kpis: { 'Analytical Precision': '96.8%', 'Throughput Speed': '94%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#0D9488" text="SP" />, backgroundColor: '#F0FDFA' },
    title: 'SparkToro',
    desc: 'Audience affinity intelligence revealing podcasts, publications, and social accounts buyers follow.',
    kpis: { 'Analytical Precision': '96.2%', 'Throughput Speed': '95%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#B45309" text="BZ" />, backgroundColor: '#FFFBEB' },
    title: 'BuzzSumo',
    desc: 'Content performance indexing and key industry journalist/creator amplification tracking.',
    kpis: { 'Analytical Precision': '95.9%', 'Throughput Speed': '96%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#1E40AF" text="MA" />, backgroundColor: '#EFF6FF' },
    title: 'Meta Ad Library API',
    desc: 'Active Facebook & Instagram ad creative volume identifying brands actively scaling paid acquisition.',
    kpis: { 'Analytical Precision': '99.2%', 'Throughput Speed': '98%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#047857" text="GA" />, backgroundColor: '#ECFDF5' },
    title: 'Google Ads Transparency',
    desc: 'Verified advertiser creative counts and regional ad format distribution across Search & YouTube.',
    kpis: { 'Analytical Precision': '99.0%', 'Throughput Speed': '98%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#0369A1" text="LA" />, backgroundColor: '#F0F9FF' },
    title: 'LinkedIn Ad Library',
    desc: 'B2B sponsored content monitoring revealing enterprise accounts actively running ABM campaigns.',
    kpis: { 'Analytical Precision': '98.6%', 'Throughput Speed': '97%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#6D28D9" text="GD" />, backgroundColor: '#F5F3FF' },
    title: 'Glassdoor & Indeed Intel',
    desc: 'Employer review ratings, CEO approval trends, and open role velocity across departments.',
    kpis: { 'Analytical Precision': '97.1%', 'Throughput Speed': '95%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#15803D" text="TP" />, backgroundColor: '#F0FDF4' },
    title: 'Trustpilot & Yelp Feeds',
    desc: 'Customer review volume, star-rating trajectories, and response-rate benchmarks for local/B2C brands.',
    kpis: { 'Analytical Precision': '98.4%', 'Throughput Speed': '97%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#BE185D" text="MD" />, backgroundColor: '#FDF2F8' },
    title: 'Modash & HypeAuditor',
    desc: 'Creator audience demographics, authenticity scoring, and engagement verification across 250M+ profiles.',
    kpis: { 'Analytical Precision': '96.7%', 'Throughput Speed': '95%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#0F172A" text="MJ" />, backgroundColor: '#F8FAFC' },
    title: 'Majestic SEO',
    desc: 'Trust Flow & Citation Flow link-graph metrics evaluating web domain credibility and digital footprint.',
    kpis: { 'Analytical Precision': '97.3%', 'Throughput Speed': '97%', 'Enrichment Impact': '92%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#2563EB" text="MZ" />, backgroundColor: '#EFF6FF' },
    title: 'Moz Domain Authority',
    desc: 'Standardized Domain Authority (DA) and spam-score filtering to eliminate low-quality shell sites.',
    kpis: { 'Analytical Precision': '97.6%', 'Throughput Speed': '98%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#C2410C" text="BF" />, backgroundColor: '#FFF7ED' },
    title: 'BrightLocal',
    desc: 'Local citation accuracy, Google Business Profile rank tracking, and multi-location franchise audits.',
    kpis: { 'Analytical Precision': '98.1%', 'Throughput Speed': '96%', 'Enrichment Impact': '95%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#5B21B6" text="YX" />, backgroundColor: '#F5F3FF' },
    title: 'Yext Knowledge Graph',
    desc: 'Multi-location retail, healthcare, and hospitality branch verification and directory consistency.',
    kpis: { 'Analytical Precision': '98.3%', 'Throughput Speed': '96%', 'Enrichment Impact': '94%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#0284C7" text="GT" />, backgroundColor: '#F0F9FF' },
    title: 'Google Trends API',
    desc: 'Regional search demand velocity and seasonal category interest modeling across target markets.',
    kpis: { 'Analytical Precision': '97.8%', 'Throughput Speed': '99%', 'Enrichment Impact': '93%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#059669" text="SP" />, backgroundColor: '#ECFDF5' },
    title: 'SafeGraph Places',
    desc: 'POI (Point-of-Interest) building footprints, NAICS codes, and physical storefront open/close status.',
    kpis: { 'Analytical Precision': '99.0%', 'Throughput Speed': '98%', 'Enrichment Impact': '97%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge shape="rect" color="#4338CA" text="FS" />, backgroundColor: '#EEF2FF' },
    title: 'Foursquare Places',
    desc: 'Global commercial venue intelligence covering 100M+ retail, dining, and enterprise locations.',
    kpis: { 'Analytical Precision': '98.5%', 'Throughput Speed': '98%', 'Enrichment Impact': '96%' }
  },
  {
    category: 'analytics',
    categoryLabel: 'Market & SEO Analytics',
    logo: { svg: <Badge color="#DC2626" text="GH" />, backgroundColor: '#FEF2F2' },
    title: 'GitHub GraphQL API',
    desc: 'Open-source repository velocity, star growth, and engineering contributor activity for DevTools ICPs.',
    kpis: { 'Analytical Precision': '99.5%', 'Throughput Speed': '99%', 'Enrichment Impact': '98%' }
  }
];