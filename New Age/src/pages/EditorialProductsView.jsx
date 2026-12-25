import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, Sparkles, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { LOTUS_CATALOG, DESIGN2_INDUSTRIES, getIndustriesForProduct } from '../data/design2Catalog';
import { CATEGORIES_MANIFEST } from '../data/categoriesManifest';
import { SpotlightProductCard, ProductInspectDrawer } from '../components/showcase/ShowcaseCatalogueSection';
import '../styles/lotusEditorial.css';

const TYPE_TABS = [
  { id: 'all', label: 'All Hardware' },
  { id: 'tubes', label: 'Pipes & Tubes' },
  { id: 'fittings', label: 'Sanitary Fittings' },
  { id: 'clamps', label: 'Clamps & Unions' },
  { id: 'valves', label: 'Hygienic Valves' },
];

const STANDARDS = ['all', 'ASTM', 'ASME BPE', '3A', 'DIN', 'SMS', 'ISO'];

export const EditorialProductsView = ({ onNavigate, onOpenEnquiry }) => {
  const reducedMotion = useReducedMotion();

  const getInitialSearch = () => {
    if (typeof window === 'undefined') return '';
    try {
      const sp = new URLSearchParams(window.location.search);
      return sp.get('search') || sp.get('q') || '';
    } catch {
      return '';
    }
  };

  const [activeTab, setActiveTab] = useState('all');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedStandard, setSelectedStandard] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [query, setQuery] = useState(getInitialSearch);
  const [inspectedItem, setInspectedItem] = useState(null);

  useEffect(() => {
    const syncSearch = () => {
      const q = getInitialSearch();
      if (q) setQuery(q);
    };
    window.addEventListener('popstate', syncSearch);
    return () => window.removeEventListener('popstate', syncSearch);
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOTUS_CATALOG.filter((item) => {
      const catOk = activeTab === 'all' || item.cat === activeTab;
      const inds = getIndustriesForProduct(item);
      const indOk = selectedIndustry === 'all' || inds.includes(selectedIndustry);
      const hay = `${item.title} ${item.desc} ${item.std || ''} ${item.finish || ''} ${item.sizes || ''} ${item.extraSpec || ''}`.toLowerCase();
      const stdOk = selectedStandard === 'all' || hay.includes(selectedStandard.toLowerCase());
      const gradeOk =
        selectedGrade === 'all' ||
        (selectedGrade === '316L'
          ? hay.includes('316') || hay.includes('ep ') || hay.includes('bpe') || hay.includes('diaphragm')
          : hay.includes('304') || item.cat === 'fittings' || item.cat === 'clamps' || item.cat === 'tubes');
      const qOk = !q || hay.includes(q);
      return catOk && indOk && stdOk && gradeOk && qOk;
    });
  }, [activeTab, selectedIndustry, selectedStandard, selectedGrade, query]);

  const activeFilterCount =
    (activeTab !== 'all' ? 1 : 0) +
    (selectedIndustry !== 'all' ? 1 : 0) +
    (selectedStandard !== 'all' ? 1 : 0) +
    (selectedGrade !== 'all' ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetAll = () => {
    setActiveTab('all');
    setSelectedIndustry('all');
    setSelectedStandard('all');
    setSelectedGrade('all');
    setQuery('');
  };

  return (
    <div className="le-root le-products-page">
      {/* 1. KINETIC VIDEO & MOTION GRAPHICS HERO */}
      <section className="le-subhero">
        <div className="le-subhero-bg" aria-hidden="true">
          <video
            src="/assets/videos/heroes/page-products.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="le-subhero-video"
          />
          <div className="le-subhero-scrim" />
          <div className="le-subhero-grid" />

          <svg className="le-tp-orbit-svg" viewBox="0 0 800 500" fill="none">
            <motion.circle
              cx="650"
              cy="220"
              r="195"
              stroke="rgba(47, 99, 255, 0.36)"
              strokeWidth="1.2"
              strokeDasharray="7 11"
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '650px 220px' }}
            />
            <motion.circle
              cx="650"
              cy="220"
              r="138"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1"
              strokeDasharray="3 9"
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '650px 220px' }}
            />
          </svg>
        </div>

        <div className="le-container le-subhero-inner">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="le-mono le-subhero-kicker">
              <Sparkles size={12} />
              LOTUS TUBES · SANITARY STAINLESS STEEL CATALOGUE
            </span>
            <h1 className="le-subhero-title">
              Precision Sanitary <span>Hardware Catalogue</span>
            </h1>
            <p className="le-subhero-desc">
              Explore our complete SS 304 and SS 316L range across electropolished tubing, orbital fittings,
              Tri-Clamp unions, and hygienic process valves — backed by EN 10204 3.1 MTC traceability.
            </p>

            <div className="le-subhero-stats">
              <div className="le-subhero-stat">
                <strong>{LOTUS_CATALOG.length}+</strong>
                <span>Product Families</span>
              </div>
              <div className="le-subhero-stat">
                <strong>Ra ≤ 0.38 µm</strong>
                <span>Electropolish Finish</span>
              </div>
              <div className="le-subhero-stat">
                <strong>EN 10204 3.1</strong>
                <span>MTC Certified</span>
              </div>
              <div className="le-subhero-stat">
                <strong>24–48h</strong>
                <span>Mumbai Dispatch Hub</span>
              </div>
            </div>

            <div className="le-subhero-actions">
              <button
                type="button"
                className="le-btn fill"
                onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Full Sanitary Catalogue RFQ')}
              >
                Request Official RFQ <ArrowUpRight size={14} />
              </button>
              <a
                href="#editorial-catalogue-grid"
                className="le-btn line"
                style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
              >
                Browse Products ↓
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. 11 MANUFACTURING CATEGORIES RIBBON */}
      <section className="le-cat-ribbon-sec">
        <div className="le-container">
          <div className="le-cat-ribbon-head">
            <div>
              <span className="le-kicker" style={{ marginBottom: '6px' }}>11 MANUFACTURING &amp; SOURCING LINES</span>
              <h2 style={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: 'clamp(26px, 3vw, 38px)', textTransform: 'uppercase' }}>
                Explore by Category Line
              </h2>
            </div>
            <span className="le-mono" style={{ fontSize: '11px', color: 'var(--muted)' }}>
              Click any category for dedicated specifications
            </span>
          </div>

          <div className="le-cat-ribbon-grid">
            {CATEGORIES_MANIFEST.map((cat, idx) => (
              <motion.a
                key={cat.id}
                href={`/category/${cat.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                className="le-cat-chip-card"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(`/category/${cat.id}`);
                  }
                }}
              >
                <div className="le-cat-chip-img">
                  <img src={cat.heroImage} alt={cat.title} loading="lazy" />
                </div>
                <div className="le-cat-chip-meta">
                  <span className="le-mono">{cat.countBadge}</span>
                  <h3>{cat.title}</h3>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE EDITORIAL FILTER & PRODUCT GRID */}
      <section className="le-section" id="editorial-catalogue-grid" style={{ paddingTop: '56px' }}>
        <div className="le-container">
          <div className="le-toolbar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '18px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
              <div className="le-tabs" role="tablist" aria-label="Hardware type filter">
                {TYPE_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`le-tab ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="le-prodpage-tab-pill"
                          className="le-tab-bg"
                          transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="le-tab-label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="le-mono" style={{ fontSize: '11.5px', color: 'var(--muted)' }}>
                Showing <strong style={{ color: 'var(--ink)' }}>{filteredItems.length}</strong> of {LOTUS_CATALOG.length} assemblies
              </div>
            </div>

            {/* Secondary Engineering Filter Row */}
            <div className="le-prodpage-filters">
              <div style={{ position: 'relative', flex: '1 1 250px', display: 'flex', alignItems: 'center' }}>
                <Search size={15} style={{ position: 'absolute', left: '14px', color: '#6b6f78', pointerEvents: 'none' }} />
                <input
                  type="search"
                  className="le-search-input"
                  style={{ width: '100%', paddingLeft: '36px' }}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search valve, pipe, Tri-Clamp, DIN, SMS..."
                  aria-label="Search full product catalogue"
                />
              </div>

              <div className="le-filter-select-wrap">
                <SlidersHorizontal size={13} />
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  aria-label="Filter by industry"
                >
                  <option value="all">All Process Industries</option>
                  {DESIGN2_INDUSTRIES.map((ind) => (
                    <option key={ind.slug} value={ind.slug}>
                      {ind.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="le-filter-select-wrap">
                <select
                  value={selectedStandard}
                  onChange={(e) => setSelectedStandard(e.target.value)}
                  aria-label="Filter by standard"
                >
                  {STANDARDS.map((std) => (
                    <option key={std} value={std}>
                      {std === 'all' ? 'All Standards' : std}
                    </option>
                  ))}
                </select>
              </div>

              <div className="le-grade-pills">
                {[
                  { id: 'all', label: 'All Grades' },
                  { id: '316L', label: 'SS 316L' },
                  { id: '304', label: 'SS 304' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGrade(g.id)}
                    className={`le-grade-pill le-mono ${selectedGrade === g.id ? 'is-active' : ''}`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              {activeFilterCount > 0 && (
                <button type="button" onClick={resetAll} className="le-reset-pill le-mono">
                  <RotateCcw size={12} />
                  Reset ({activeFilterCount})
                </button>
              )}
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="le-prod-grid">
              {filteredItems.map((item) => (
                <SpotlightProductCard
                  key={item.id}
                  item={item}
                  onInspect={setInspectedItem}
                  onNavigate={onNavigate}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '56px 20px', border: '1px dashed var(--hair)', borderRadius: '18px' }}>
              <h3 style={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: '30px', textTransform: 'uppercase', marginBottom: '8px' }}>
                No Matching Components Found
              </h3>
              <p style={{ color: 'var(--muted)', marginBottom: '18px' }}>
                Try clearing one of the industry, standard, or keyword filters to view all sanitary components.
              </p>
              <button type="button" className="le-btn fill" onClick={resetAll}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <ProductInspectDrawer
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
        onNavigate={onNavigate}
        onOpenEnquiry={onOpenEnquiry}
        reducedMotion={reducedMotion}
      />
    </div>
  );
};

export default EditorialProductsView;
