import React, { useState } from 'react';
import { CONFIG } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import JourneyTimeline from '../components/about/JourneyTimeline';

const ASSURANCE_PILLARS = [
  {
    id: 'metallurgy',
    num: '01',
    icon: '🔬',
    title: 'Verified Metallurgy',
    badge: 'ASTM A270 • ASME BPE',
    desc: 'Positive Material Identification (PMI) spectrometer checks confirm precise Chromium (16–18%), Nickel (10–14%), and Molybdenum (2.0–3.0%) content in every SS 316L heat.',
    metric: '100% PMI Screened',
  },
  {
    id: 'profilometry',
    num: '02',
    icon: '✨',
    title: 'Ra Profilometry',
    badge: 'Clean-In-Place (CIP) Ready',
    desc: 'Contact stylus profilometer testing verifies internal roughness Ra ≤ 0.38 µm (15 µin) for EP mirror lines, eliminating microscopic crevices where biofilms could incubate.',
    metric: 'Ra ≤ 0.38 µm Max',
  },
  {
    id: 'traceability',
    num: '03',
    icon: '📋',
    title: '100% Heat Traceability',
    badge: 'Audit-Ready Documentation',
    desc: 'Every length of tube and forged fitting carries distinct laser-etched heat codes matched 1:1 with manufacturer EN 10204 3.1 chemical and tensile test certificates.',
    metric: 'EN 10204 3.1 MTC',
  },
  {
    id: 'dispatch',
    num: '04',
    icon: '🚀',
    title: 'Rapid Dispatch',
    badge: 'Pan-India & Global Air/Sea',
    desc: 'Centralized stocking in South Mumbai enables rapid ground dispatch across major manufacturing clusters (Gujarat, Maharashtra, Telangana, Karnataka) and international sea ports.',
    metric: '24–48h Staging',
  },
];

export const AboutView = ({ onOpenEnquiry }) => {
  const { currentLang, localizePath } = useLanguage();
  const rawPhone = (CONFIG.primaryPhone || '+91 9867304316').replace(/\s+/g, '');
  const [activePillar, setActivePillar] = useState(0);

  return (
<<<<<<< HEAD
    <div className="about-page-view">
      {/* 1. Cinematic Architectural Hero */}
      <PageHero
        video="/assets/videos/heroes/page-about.mp4"
        image="/assets/images/hero/hero-about-commercial-factory.jpg"
        badge="Lotus Impex Division • Mumbai Central Stockhub"
        title="Engineered for Sterile Purity. Built for Industrial Trust."
        subtitle="Premier Stockist, Fabricator & Global Exporter of Stainless Steel Sanitary Piping Systems"
        description="Operating from Girgaon, Mumbai, Lotus Tubes delivers high-integrity SS 304 and SS 316L sanitary tubes, orbital fittings, and hygienic valves to pharmaceutical manufacturers, biotech skids, and sanitary food plants across India and global export destinations."
        stats={[
          { value: 'Girgaon, Mumbai', label: 'Central Distribution Hub' },
          { value: 'SS 316L / 304', label: 'Certified Metallurgy' },
          { value: 'EN 10204 3.1', label: '100% Heat Traceability' },
          { value: '24-48h', label: 'Rapid Dispatch Lead Time' }
        ]}
        actions={[
          <button
            key="rfq"
            type="button"
            onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Lotus Tubes Corporate Sourcing Consultation')}
            className="btn btn--primary"
          >
            Consult Engineering Team &rarr;
          </button>,
          <a key="cat" href={localizePath('/products', currentLang)} className="btn btn--outline">
            Explore 30+ Component Range
          </a>
        ]}
      />
=======
    <div className="about-page-view bg-[#EEF4FF] text-[#001B5E]">
      {/* 1. CINEMATIC HERO WITH 3-SECOND LOOPING FORWARD-MOTION DISPATCH BACKGROUND */}
      <section className="relative w-full overflow-hidden bg-[#001B5E] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/15">
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
          <img
            src="/F.Assets/images/brand/lotus-industrial-hq.jpg"
            alt=""
            className="w-full h-full object-cover opacity-55"
            style={{
              animation: 'aboutTruckForwardLoop 3s ease-in-out infinite',
              transformOrigin: '28% 72%',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(125deg, rgba(0, 27, 94, 0.88) 0%, rgba(11, 49, 150, 0.72) 55%, rgba(138, 0, 66, 0.65) 100%)',
            }}
          />
        </div>
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono uppercase tracking-wider text-[#FF75B5] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#FF2E8B] animate-pulse" />
            <span>Lotus Impex Division • Mumbai Central Stockhub</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 max-w-3xl leading-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Engineered for Sterile Purity. Built for Industrial Trust.
          </h1>

          <p className="text-base sm:text-lg text-slate-100 max-w-3xl leading-relaxed mb-6">
            Operating from Girgaon, Mumbai, Lotus Tubes delivers high-integrity SS 304 and SS 316L sanitary tubes, orbital fittings, and hygienic valves to pharmaceutical manufacturers, biotech skids, and sanitary food plants across India and global export destinations.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mb-8">
            {[
              { value: 'Girgaon, Mumbai', label: 'Central Distribution Hub' },
              { value: 'SS 316L / 304', label: 'Certified Metallurgy' },
              { value: 'EN 10204 3.1', label: '100% Heat Traceability' },
              { value: '24–48h', label: 'Rapid Dispatch Lead Time' },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3">
                <div className="text-sm sm:text-base font-extrabold text-white">{s.value}</div>
                <div className="text-[11px] text-slate-200">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Lotus Tubes Corporate Sourcing Consultation')}
              className="px-6 py-3 rounded-xl font-bold text-sm text-white shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #D1005E, #9B0047)' }}
            >
              Consult Engineering Team &rarr;
            </button>
            <a
              href={localizePath('/products', currentLang)}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-white text-[#001B5E] hover:bg-[#F3F7FF] transition-colors"
            >
              Explore 39+ Component Range
            </a>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE CORPORATE OVERVIEW & VERIFIED ACCREDITATIONS */}
      <section className="site-container py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#001B5E]/15 text-[#D1005E] text-xs font-mono font-bold uppercase tracking-wider">
              <span>🏛️ Sourcing Lineage &amp; Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#001B5E] tracking-tight leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
              Specialized Hygienic Supply Sourced for Zero-Defect Process Architecture
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              Established as an engineering division of <strong>Lotus Impex</strong> (registered in Mumbai, 2019),
              <strong> Lotus Tubes</strong> was created to eliminate the chronic sourcing bottlenecks faced by biotech skid fabricators,
              WFI plant engineers, and pharmaceutical cleanroom project teams.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              Where conventional commercial pipe suppliers treat stainless steel as a generic commodity, we understand that hygienic processes
              demand absolute microbiological safety. Every tube, elbow, ferrule, and valve we stock is strictly inspected for
              <strong> internal surface roughness (Ra ≤ 0.38 µm)</strong>, true concentricity, orbital weldability, and full EN 10204 3.1 MTC chemistry compliance.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#001B5E]/10">
              <div className="p-3 bg-white rounded-xl border border-[#001B5E]/10 shadow-sm">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">GSTIN Registration</div>
                <div className="text-xs font-mono font-bold text-[#001B5E] mt-1 break-all">{CONFIG.gstin}</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#001B5E]/10 shadow-sm">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">IEC Export Code</div>
                <div className="text-xs font-mono font-bold text-[#001B5E] mt-1">{CONFIG.iec}</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#001B5E]/10 shadow-sm">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Stockhub Hub</div>
                <div className="text-xs font-mono font-bold text-[#001B5E] mt-1">Girgaon, Mumbai</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#001B5E]/10 shadow-sm">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Dispatch Speed</div>
                <div className="text-xs font-mono font-bold text-[#D1005E] mt-1">24–48 Hours</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="/quote" className="btn btn--primary">
                Submit Bill of Quantities (BOQ) &rarr;
              </a>
              <a href={`tel:${rawPhone}`} className="btn btn--outline-dark">
                📞 Call Direct Sales Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#001B5E]/15 shadow-xl bg-white img-protect-wrap">
              <img
                src="/F.Assets/images/company/lotus-tubes-corporate-office.jpg"
                alt="Lotus Tubes Corporate Office and Mumbai Distribution Center"
                className="w-full h-80 sm:h-96 object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001B5E] via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF75B5] block mb-1">
                  Mumbai Central Inventory Center
                </span>
                <h3 className="text-lg font-bold text-white leading-snug">
                  Precision Temperature-Controlled Stocking of Sanitary Tubes &amp; Valves
                </h3>
                <p className="text-xs text-slate-200 mt-1">
                  Protected end-cap packaging, batch-segregated shelving, and ready dispatch staging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPERATIONAL ASSURANCE — INTERACTIVE ANIMATED 4-PILLAR STAGE */}
      <section className="bg-white py-16 sm:py-20 border-y border-[#001B5E]/10">
        <div className="site-container">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-mono font-bold tracking-widest text-[#D1005E] uppercase">
              Operational Assurance
            </span>
            <h2 className="text-3xl font-extrabold text-[#001B5E] tracking-tight mt-2" style={{ fontFamily: "'Syne', sans-serif" }}>
              The Four Pillars of Sterile Engineering
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Hover or select any pillar to inspect how our Mumbai engineering desk guarantees reliability from melt to skid.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ASSURANCE_PILLARS.map((pillar, idx) => {
              const isActive = idx === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onMouseEnter={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                  className={`text-left relative rounded-2xl p-6 border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'bg-[#001B5E] text-white border-[#D1005E] shadow-2xl -translate-y-2'
                      : 'bg-[#F7FAFF] text-[#001B5E] border-[#001B5E]/12 hover:-translate-y-1 hover:shadow-lg'
                  }`}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 transition-transform duration-300 ${
                      isActive ? 'bg-[#FF2E8B] scale-x-100' : 'bg-[#001B5E] scale-x-0'
                    }`}
                  />
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 ${
                        isActive ? 'bg-white/15 scale-110' : 'bg-white shadow-sm'
                      }`}
                    >
                      {pillar.icon}
                    </div>
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full ${
                        isActive ? 'bg-[#D1005E] text-white' : 'bg-[#E9F0FF] text-[#001B5E]'
                      }`}
                    >
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {pillar.title}
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 ${isActive ? 'text-slate-200' : 'text-slate-600'}`}>
                    {pillar.desc}
                  </p>
                  <div
                    className={`pt-3 border-t text-[11px] font-mono font-bold flex items-center justify-between ${
                      isActive ? 'border-white/15 text-[#FF75B5]' : 'border-[#001B5E]/10 text-[#D1005E]'
                    }`}
                  >
                    <span>{pillar.badge}</span>
                    <span>{pillar.metric}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EVOLUTION & FAMILY HERITAGE — ACETERNITY-STYLE VERTICAL TIMELINE */}
      <JourneyTimeline />

      {/* 5. AUTHENTIC SOURCING GUARANTEE NOTICE */}
      <section className="site-container py-16 sm:py-20">
        <div className="bg-[#001B5E] rounded-2xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <span className="text-xs font-mono font-bold tracking-widest text-[#FF75B5] uppercase">
              Authentic Sourcing Guarantee
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
              No Counterfeit Alloys. No Compromised Roughness. Ever.
            </h3>
            <p className="text-sm text-slate-200 mt-3 leading-relaxed">
              We operate with uncompromising transparency. We partner with tier-1 precision drawing mills and certified CNC machining foundries. All MTC 3.1 certificates provided by Lotus Tubes correspond to verifiable heats and tested batches. If an alloy does not match our guaranteed specification, we replace it immediately without question.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <a href={localizePath('/quality', currentLang)} className="btn btn--primary">
                Review MTC 3.1 &amp; Quality Benchmarks &rarr;
              </a>
              <a href={localizePath('/contact', currentLang)} className="btn btn--outline">
                Visit Our Girgaon Office
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes aboutTruckForwardLoop {
          0% { transform: scale(1) translate3d(0%, 0%, 0); }
          100% { transform: scale(1.12) translate3d(2.5%, 1.5%, 0); }
        }
      `}</style>
    </div>
  );
};

export default AboutView;
