import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, X, FileText, CheckCircle2 } from 'lucide-react';
import { LOTUS_CATALOG, resolveDesign2Img, getIndustryNamesForProduct } from '../../data/design2Catalog';

const CATEGORY_TABS = [
  { id: 'all', label: `All (${LOTUS_CATALOG.length})` },
  { id: 'tubes', label: 'Tubes' },
  { id: 'fittings', label: 'Fittings' },
  { id: 'clamps', label: 'Clamps & Unions' },
  { id: 'valves', label: 'Valves' },
];

const SpotlightProductCard = ({ item, onInspect, onNavigate, reducedMotion }) => {
  const [cursor, setCursor] = useState({ x: 50, y: 50, rx: 0, ry: 0 });
  const imgSrc = item.images?.length ? resolveDesign2Img(item.images[0]) : '/F.Assets/images/brand/final-logo.png';
  const indTags = getIndustryNamesForProduct(item).slice(0, 2);

  const handleMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -3.5;
    const ry = ((px - 50) / 50) * 3.5;
    setCursor({ x: px, y: py, rx, ry });
  };

  const resetMove = () => setCursor({ x: 50, y: 50, rx: 0, ry: 0 });

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      className="le-spot-card"
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${cursor.rx}deg) rotateY(${cursor.ry}deg)`,
            }
      }
    >
      <div
        className="le-spot-glow"
        style={{
          background: `radial-gradient(360px circle at ${cursor.x}% ${cursor.y}%, rgba(47, 99, 255, 0.14), transparent 60%)`,
        }}
        aria-hidden="true"
      />

      <div
        className="le-spot-media"
        style={{ cursor: 'pointer' }}
        onClick={() => onInspect(item)}
      >
        <span className="le-spot-badge">{item.cat}</span>
        <img src={imgSrc} alt={item.title} loading="lazy" />
      </div>

      <div className="le-spot-body">
        <div className="le-spot-std">
          {item.std} · {item.sizes}
        </div>
        <h3 className="le-spot-title">{item.title}</h3>
        <p className="le-spot-desc">{item.desc}</p>

        {indTags.length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
            {indTags.map((tag) => (
              <span
                key={tag}
                className="le-mono"
                style={{
                  fontSize: '10px',
                  padding: '4px 9px',
                  borderRadius: '999px',
                  background: '#eef2ff',
                  color: '#2f63ff',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="le-spot-actions">
          <button
            type="button"
            className="le-spot-btn"
            onClick={() => onInspect(item)}
          >
            Quick Inspect
            <ArrowUpRight size={13} />
          </button>
          <a
            href={`/product/${item.id}`}
            className="le-spot-link"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(`/product/${item.id}`);
              }
            }}
          >
            Full Spec →
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const ShowcaseCatalogueSection = ({ onNavigate, onOpenEnquiry }) => {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('all');
  const [query, setQuery] = useState('');
  const [inspectedItem, setInspectedItem] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOTUS_CATALOG.filter((item) => {
      const catMatch = activeTab === 'all' || item.cat === activeTab;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        (item.std || '').toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeTab, query]);

  const handleOpenInspect = (item) => {
    setActivePhotoIdx(0);
    setInspectedItem(item);
  };

  return (
    <section className="le-section" id="catalogue">
      <div className="le-container">
        <div className="le-sec-head">
          <div>
            <span className="le-kicker">04 · ALL LOTUS TUBES PRODUCTS ({visibleItems.length} OF {LOTUS_CATALOG.length})</span>
            <h2 className="le-sec-title">Complete Product Catalogue</h2>
          </div>
          <p className="le-sec-sub">
            Inspect genuine SS 304 and SS 316L product assemblies. Material grades, surface finishes, dimensions, and
            EN 10204 3.1 MTC documentation are confirmed against each enquiry.
          </p>
        </div>

        <div className="le-toolbar">
          <div className="le-tabs" role="tablist" aria-label="Product category filter">
            {CATEGORY_TABS.map((tab) => {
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
                      layoutId="le-tab-pill"
                      className="le-tab-bg"
                      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="le-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: '14px', color: '#6b6f78', pointerEvents: 'none' }}
              />
              <input
                type="search"
                className="le-search-input"
                style={{ paddingLeft: '36px' }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pipe, valve, DIN, 3A..."
                aria-label="Filter showcase catalogue"
              />
            </div>

            <a
              href="/products"
              className="le-btn line"
              style={{ height: '40px', padding: '0 18px', fontSize: '11px' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/products');
                }
              }}
            >
              All {LOTUS_CATALOG.length}+ Families →
            </a>
          </div>
        </div>

        <div className="le-prod-grid">
          {visibleItems.map((item) => (
            <SpotlightProductCard
              key={item.id}
              item={item}
              onInspect={handleOpenInspect}
              onNavigate={onNavigate}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>

      {/* Quick-Inspect Specification Drawer */}
      <AnimatePresence>
        {inspectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(17, 17, 17, 0.56)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
            onClick={() => setInspectedItem(null)}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                width: 'min(540px, 100vw)',
                height: '100%',
                background: '#ffffff',
                color: '#111111',
                overflowY: 'auto',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                boxShadow: '-12px 0 40px rgba(0,0,0,0.2)',
              }}
              role="dialog"
              aria-modal="true"
              aria-label={inspectedItem.title}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="le-kicker" style={{ margin: 0 }}>
                  TECHNICAL INSPECT · {inspectedItem.cat}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectedItem(null)}
                  aria-label="Close inspection panel"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '999px',
                    border: '1px solid #d9dbe0',
                    background: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div
                style={{
                  borderRadius: '14px',
                  background: '#f5f7fb',
                  border: '1px solid #e4e7ee',
                  aspectRatio: '4 / 3',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '20px',
                }}
              >
                <img
                  src={
                    inspectedItem.images?.[activePhotoIdx]
                      ? resolveDesign2Img(inspectedItem.images[activePhotoIdx])
                      : '/F.Assets/images/brand/final-logo.png'
                  }
                  alt={inspectedItem.title}
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                />
              </div>

              {inspectedItem.images?.length > 1 && (
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
                  {inspectedItem.images.map((imgPath, idx) => (
                    <button
                      key={imgPath}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      style={{
                        width: '68px',
                        height: '52px',
                        borderRadius: '8px',
                        border: idx === activePhotoIdx ? '2px solid #2f63ff' : '1px solid #d9dbe0',
                        background: '#f8f9fc',
                        padding: '4px',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={resolveDesign2Img(imgPath)}
                        alt={`${inspectedItem.title} view ${idx + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </button>
                  ))}
                </div>
              )}

              <div>
                <h3
                  style={{
                    fontFamily: '"Anton", Impact, sans-serif',
                    fontSize: '34px',
                    lineHeight: 1.05,
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  {inspectedItem.title}
                </h3>
                <p style={{ fontSize: '14.5px', lineHeight: 1.55, color: '#5d6270' }}>
                  {inspectedItem.extraSpec || inspectedItem.desc}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: '#f8f9fc',
                  border: '1px solid #e4e7ee',
                }}
              >
                <div>
                  <div className="le-mono" style={{ fontSize: '10px', color: '#6b6f78', textTransform: 'uppercase' }}>
                    Material Grades
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>SS 304 / SS 316L</div>
                </div>
                <div>
                  <div className="le-mono" style={{ fontSize: '10px', color: '#6b6f78', textTransform: 'uppercase' }}>
                    Reference Standard
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>
                    {inspectedItem.std || 'Confirmed per enquiry'}
                  </div>
                </div>
                <div>
                  <div className="le-mono" style={{ fontSize: '10px', color: '#6b6f78', textTransform: 'uppercase' }}>
                    Surface Finish
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>
                    {inspectedItem.finish || 'EP / MP (Per supply)'}
                  </div>
                </div>
                <div>
                  <div className="le-mono" style={{ fontSize: '10px', color: '#6b6f78', textTransform: 'uppercase' }}>
                    Size Envelope
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>
                    {inspectedItem.sizes || 'Confirmed per enquiry'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#5d6270' }}>
                <CheckCircle2 size={15} color="#2f63ff" />
                <span>EN 10204 3.1 MTC &amp; availability confirmed against formal enquiry.</span>
              </div>

              {inspectedItem.pdfs?.length > 0 && (
                <a
                  href={resolveDesign2Img(inspectedItem.pdfs[0].path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="le-btn line"
                  style={{ justifyContent: 'flex-start', height: '42px', padding: '0 16px' }}
                >
                  <FileText size={15} />
                  <span>{inspectedItem.pdfs[0].name}</span>
                </a>
              )}

              <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', paddingTop: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="le-btn fill"
                  style={{ flex: 1, height: '44px' }}
                  onClick={() => {
                    const target = inspectedItem;
                    setInspectedItem(null);
                    if (onOpenEnquiry) onOpenEnquiry(target.id, target.title);
                  }}
                >
                  Request Specification Quote
                </button>
                <a
                  href={`/product/${inspectedItem.id}`}
                  className="le-btn line"
                  style={{ height: '44px' }}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      setInspectedItem(null);
                      onNavigate(`/product/${inspectedItem.id}`);
                    }
                  }}
                >
                  Open Full Page →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ShowcaseCatalogueSection;
