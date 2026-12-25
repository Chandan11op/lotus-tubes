import { AI_TEAM_MEMBERS, CONFIG, LEADERSHIP } from './siteData';

export const TEAM_PORTFOLIO_PROFILES = [
  {
    slug: 'chirag-shah',
    id: 'chirag-shah',
    name: LEADERSHIP.name,
    role: LEADERSHIP.title,
    department: 'Executive Leadership & Owner',
    badge: '01 · Managing Director & Principal',
    location: LEADERSHIP.location,
    photo: LEADERSHIP.photo,
    focalPoint: 'center 12%',
    email: CONFIG.primaryEmail,
    phone: CONFIG.primaryPhone,
    whatsapp: CONFIG.whatsappNumber,
    backgroundVideo: '/assets/videos/heroes/page-about.mp4',
    fallbackVideo: '/assets/videos/heroes/lotus-sanitary-flow.mp4',
    headline: 'Stewarding Multi-Generational Metallurgical Precision Since 1989',
    summary: LEADERSHIP.summary,
    quote:
      'Every sanitary pipe, valve, and fitting that leaves our Mumbai desk carries our family commitment to zero-compromise hygiene and full heat traceability.',
    impactMetrics: [
      { value: '1989', label: 'Family Enterprise Heritage' },
      { value: '100%', label: 'EN 10204 3.1 Traceability' },
      { value: '12+', label: 'Global Export Corridors' },
    ],
    workResponsibilities: [
      {
        step: '01',
        title: 'Strategic Mill & Alloy Governance',
        desc: 'Personally vets SS 304 and SS 316L certified mill sources, ensuring strict chemical composition and Ra ≤ 0.38 µm electropolished standards.',
      },
      {
        step: '02',
        title: 'Enterprise & EPC Contract Oversight',
        desc: 'Leads long-term supply partnerships with flagship pharmaceutical, biotechnology, dairy, and beverage plants across India and abroad.',
      },
      {
        step: '03',
        title: 'Quality & Export Compliance Sign-Off',
        desc: 'Oversees IEC export documentation, pressure-testing protocols, and custom sanitary manifold fabrication programs.',
      },
    ],
    specialties: ['SS 316L / 304 Sourcing', 'ASME BPE & ASTM A270', 'EN 10204 3.1 Governance', 'Global Export Contracts'],
    channels: ['Executive Desk', 'Enterprise Contracts', 'Direct WhatsApp', 'Mumbai Hub'],
  },
  ...AI_TEAM_MEMBERS.map((m, idx) => {
    const configs = {
      'anjali-pandey': {
        badge: '02 · Quotations & Engineering Desk',
        backgroundVideo: '/assets/videos/heroes/page-products.mp4',
        headline: 'Rapid Dimensional Matching & Certified Mill Quotations',
        quote:
          'Accurate BOQ interpretation saves engineering teams days during plant shutdowns and cleanroom commissioning.',
        impactMetrics: [
          { value: '< 2 hrs', label: 'Target Quote Turnaround' },
          { value: '39+', label: 'Product Families Covered' },
          { value: 'ASTM / DIN', label: 'Cross-Standard Mapping' },
        ],
        workResponsibilities: [
          {
            step: '01',
            title: 'BOQ & Dimensional Verification',
            desc: 'Evaluates OD/NB dimensions, wall gauges, and end connections across ASTM A270, ASME BPE, DIN 11850, and SMS 1145.',
          },
          {
            step: '02',
            title: 'Formal Commercial Quotations',
            desc: 'Prepares itemized B2B quotations with verified ready-stock availability, surface finish grades (EP / MP), and lead times.',
          },
          {
            step: '03',
            title: 'Custom Valve & Fitting Sizing',
            desc: 'Coordinates Tri-Clamp, pneumatic actuation, and custom spool specifications directly with plant procurement engineers.',
          },
        ],
        specialties: ['BOQ Pricing', 'ASME BPE Sizing', 'DIN / SMS Mapping', 'Ready-Stock Allocation'],
      },
      'riya-shah': {
        badge: '03 · Commercial Accounts & Billing',
        backgroundVideo: '/assets/videos/heroes/page-resources.mp4',
        headline: 'GST-Compliant Invoicing & Seamless Dispatch Reconciliation',
        quote:
          'Clean commercial documentation keeps every B2B supply chain moving without customs or audit delays.',
        impactMetrics: [
          { value: '100%', label: 'HSN & GST Compliance' },
          { value: '24–48h', label: 'Dispatch Billing Sync' },
          { value: 'Zero', label: 'Ledger Discrepancies' },
        ],
        workResponsibilities: [
          {
            step: '01',
            title: 'Tax Invoicing & HSN Governance',
            desc: 'Generates compliant GST tax invoices, e-Way bills, and export commercial documentation aligned with client purchase orders.',
          },
          {
            step: '02',
            title: 'Payment & Credit Reconciliation',
            desc: 'Maintains transparent account statements, proforma clearances, and milestone billing for turnkey project dispatches.',
          },
          {
            step: '03',
            title: 'Audit-Ready Commercial Records',
            desc: 'Links every invoice directly to dispatch challans and EN 10204 3.1 MTC packs for effortless procurement audits.',
          },
        ],
        specialties: ['GST & HSN Billing', 'Proforma Clearance', 'Export Documentation', 'Ledger Audits'],
      },
      'neha-desai': {
        badge: '04 · Client Resolution & Technical Support',
        backgroundVideo: '/assets/videos/heroes/page-quality.mp4',
        headline: 'Metallurgical Answers & Traceable Technical Resolution',
        quote:
          'Every technical enquiry deserves a clear, engineering-backed answer supported by test certificates.',
        impactMetrics: [
          { value: 'Ra ≤ 0.38µm', label: 'Roughness Verification' },
          { value: '3.1 MTC', label: 'Document Retrieval' },
          { value: '99.4%', label: 'First-Contact Clarity' },
        ],
        workResponsibilities: [
          {
            step: '01',
            title: 'Technical Enquiry Triage',
            desc: 'Resolves material grade selection (SS 304 vs SS 316L), elastomer compatibility (EPDM/PTFE/Silicone/Viton), and pressure queries.',
          },
          {
            step: '02',
            title: 'MTC & Roughness Certification Desk',
            desc: 'Coordinates with inspection teams to deliver heat-number Mill Test Certificates, PMI reports, and finish logs.',
          },
          {
            step: '03',
            title: 'Post-Supply Technical Assistance',
            desc: 'Supports installation teams with dimensional drawings, gasket replacement charts, and CIP/SIP operational guidance.',
          },
        ],
        specialties: ['Material Compatibility', 'EN 10204 3.1 MTCs', 'Elastomer Selection', 'Technical Drawings'],
      },
      'arjun-yadav': {
        badge: '05 · Operations & Live Concierge',
        backgroundVideo: '/assets/videos/heroes/lotus-sanitary-flow.mp4',
        headline: 'End-to-End Dispatch Tracking & Client Operations',
        quote:
          'From warehouse inspection in Mumbai to site delivery, we keep clients informed at every milestone.',
        impactMetrics: [
          { value: '24–48h', label: 'Mumbai Hub Dispatch' },
          { value: 'Live', label: 'Order Milestone Sync' },
          { value: 'Pan-India', label: '& Export Logistics' },
        ],
        workResponsibilities: [
          {
            step: '01',
            title: 'Inventory Packing & End-Cap Protection',
            desc: 'Oversees cleanroom-friendly protective sleeving, Tri-Clamp end capping, and seaworthy crating before dispatch.',
          },
          {
            step: '02',
            title: 'Cross-Desk Order Coordination',
            desc: 'Synchronizes sales quotations, billing clearances, and warehouse picking so urgent shutdown orders ship on schedule.',
          },
          {
            step: '03',
            title: 'Live Tracking & Concierge Updates',
            desc: 'Provides instant LR/courier updates, WhatsApp status alerts, and responsive priority escalation for active orders.',
          },
        ],
        specialties: ['Dispatch Logistics', 'Protective Packaging', 'Shutdown Expediting', 'Live Order Tracking'],
      },
    };

    const extra = configs[m.id] || {};
    return {
      slug: m.id,
      id: m.id,
      name: m.name,
      role: m.role,
      department: m.department,
      badge: extra.badge || `0${idx + 2} · ${m.department}`,
      location: 'Girgaon, Mumbai, India',
      photo: m.photo,
      focalPoint: m.focalPoint || 'center top',
      email: m.email,
      phone: CONFIG.primaryPhone,
      whatsapp: CONFIG.whatsappNumber,
      backgroundVideo: extra.backgroundVideo || '/assets/videos/heroes/lotus-sanitary-flow.mp4',
      fallbackVideo: '/assets/videos/heroes/lotus-sanitary-flow.mp4',
      headline: extra.headline || m.role,
      summary: m.summary,
      quote: extra.quote || m.value,
      impactMetrics: extra.impactMetrics || [
        { value: 'Active', label: m.status },
        { value: 'Mumbai', label: 'Supply Hub' },
      ],
      workResponsibilities: extra.workResponsibilities || [],
      specialties: extra.specialties || m.channels || [],
      channels: m.channels || [],
    };
  }),
];

export const getTeamProfileBySlug = (slug) => {
  if (!slug) return TEAM_PORTFOLIO_PROFILES[0];
  const clean = slug.toLowerCase().trim();
  return (
    TEAM_PORTFOLIO_PROFILES.find((p) => p.slug === clean || p.id === clean) ||
    TEAM_PORTFOLIO_PROFILES[0]
  );
};
