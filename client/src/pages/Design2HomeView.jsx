import React, { useEffect, useMemo, useRef, useState } from 'react';
import { apiService } from '../services/api';
import { INDUSTRIES } from '../data/siteData';
import {
  DESIGN2_INDUSTRIES,
  LOTUS_CATALOG,
  getIndustriesForProduct,
  getIndustryNamesForProduct,
  resolveDesign2Img,
} from '../data/design2Catalog';
import '../styles/design2.css';

const CATEGORY_TABS = [
  { id: 'all', label: `All (${LOTUS_CATALOG.length})` },
  { id: 'valves', label: 'Valves' },
  { id: 'fittings', label: 'Fittings' },
  { id: 'tubes', label: 'Tubes' },
  { id: 'clamps', label: 'Clamps & Unions' },
];

// Best 5 Flagship Product Cards for 3D Coverflow Stage
const COVERFLOW_FEATURED_IDS = [
  'ss-3pcs-ball-valve-tc-end',
  'ss-butterfly-valve',
  'ss-ep-pipe',
  'stainless-steel-diaphgram-valve-tc-end',
  'ss-slight-glass-tc-end',
];

const Watermark = () => (
  <img
    src="/assets/transparent.png"
    alt=""
    aria-hidden="true"
    className="d2-watermark"
  />
);

export const Design2HomeView = ({ onNotify }) => {
  // Custom Magnetic Cursor & Scroll Ribbon
  const cursorRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) setScrollPct(Math.min(100, Math.max(0, (window.scrollY / h) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Scroll Reveal Observer (Window + Split-Right internal scroll container)
  const splitRightRef = useRef(null);

  useEffect(() => {
    const windowEls = document.querySelectorAll('.d2-root .reveal-anim:not(.split-right .reveal-anim)');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    windowEls.forEach((el) => obs.observe(el));

    const splitEls = document.querySelectorAll('.d2-root .split-right .reveal-anim');
    const splitObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            splitObs.unobserve(en.target);
          }
        });
      },
      { root: splitRightRef.current, threshold: 0.1 }
    );
    splitEls.forEach((el) => splitObs.observe(el));

    return () => {
      obs.disconnect();
      splitObs.disconnect();
    };
  }, []);

  const handleSplitHeroWheel = (e) => {
    const el = splitRightRef.current;
    if (!el || window.innerWidth <= 960) return;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
    const atTop = el.scrollTop <= 2;
    if (e.deltaY > 0 && !atBottom) {
      e.preventDefault();
      el.scrollTop += e.deltaY;
    } else if (e.deltaY < 0 && !atTop) {
      e.preventDefault();
      el.scrollTop += e.deltaY;
    }
  };

  // 3D Coverflow State (5 Flagship Products + Wheel Scroll / Drag Navigation)
  const coverflowProducts = useMemo(() => {
    const picked = COVERFLOW_FEATURED_IDS.map((id) => LOTUS_CATALOG.find((p) => p.id === id)).filter(Boolean);
    return picked.length >= 4 ? picked : LOTUS_CATALOG.slice(0, 5);
  }, []);

  const [cfIndex, setCfIndex] = useState(0);
  const totalCovers = coverflowProducts.length;
  const wheelLockRef = useRef(0);
  const dragStartXRef = useRef(null);

  const handleCoverflowWheel = (e) => {
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 10) return;
    e.preventDefault();
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;
    wheelLockRef.current = now;
    if (delta > 0) {
      setCfIndex((c) => (c + 1) % totalCovers);
    } else {
      setCfIndex((c) => (c - 1 + totalCovers) % totalCovers);
    }
  };

  const handlePointerDown = (e) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) {
        setCfIndex((c) => (c + 1) % totalCovers);
      } else {
        setCfIndex((c) => (c - 1 + totalCovers) % totalCovers);
      }
    }
  };

  // Metallurgical Surface Lab — 3.5-Second Looping Muted Lab Testing Glimpse
  const raCanvasRef = useRef(null);
  const [raMode, setRaMode] = useState('ep');

  useEffect(() => {
    const canvas = raCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    const LOOP_MS = 3500; // 3.5 second seamless loop
    const startTime = performance.now();

    const drawLabLoop = (now) => {
      const elapsed = (now - startTime) % LOOP_MS;
      const progress = elapsed / LOOP_MS; // 0..1
      const w = canvas.width;
      const h = canvas.height;

      // Dark lab oscilloscope background
      ctx.fillStyle = '#041542';
      ctx.fillRect(0, 0, w, h);

      // Calibration grid
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let y = 36; y < h; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let x = 56; x < w; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Stainless steel tube cross-section specimen bar at bottom
      const specY = h - 54;
      const grad = ctx.createLinearGradient(0, specY, 0, h - 18);
      grad.addColorStop(0, '#94A3B8');
      grad.addColorStop(0.5, '#E2E8F0');
      grad.addColorStop(1, '#64748B');
      ctx.fillStyle = grad;
      ctx.fillRect(24, specY, w - 48, 26);

      // Scanning laser / stylus probe sweeping left -> right in 3.5s
      const scanX = 32 + progress * (w - 64);
      ctx.strokeStyle = raMode === 'ep' ? '#FF2E8B' : '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(scanX, 24);
      ctx.lineTo(scanX, specY);
      ctx.stroke();

      // Probe head
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(scanX - 10, 14, 20, 12);
      ctx.fillStyle = raMode === 'ep' ? '#FF2E8B' : '#38BDF8';
      ctx.beginPath();
      ctx.arc(scanX, specY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Live Ra micro-topography waveform traced up to scanX
      const amp = raMode === 'ep' ? 11 : 34;
      const freq = raMode === 'ep' ? 0.032 : 0.062;
      const baseLine = h / 2 - 14;
      ctx.strokeStyle = raMode === 'ep' ? '#FF2E8B' : '#60A5FA';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 24; x <= scanX; x += 3) {
        const y =
          baseLine +
          Math.sin(x * freq + progress * Math.PI * 2) * amp +
          Math.cos(x * freq * 1.9 - progress * Math.PI * 2) * (amp * 0.38);
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // HUD telemetry overlay
      ctx.fillStyle = 'rgba(0, 27, 94, 0.85)';
      ctx.fillRect(16, 12, 235, 30);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      const liveRa = raMode === 'ep' ? (0.31 + Math.sin(progress * Math.PI * 4) * 0.04).toFixed(2) : (0.71 + Math.sin(progress * Math.PI * 4) * 0.06).toFixed(2);
      ctx.fillText(`LAB SCAN • Ra ${liveRa} µm • 3.5s LOOP`, 26, 31);

      // Loop progress bar at bottom
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillRect(24, h - 10, w - 48, 3);
      ctx.fillStyle = raMode === 'ep' ? '#FF2E8B' : '#38BDF8';
      ctx.fillRect(24, h - 10, (w - 48) * progress, 3);

      rafId = requestAnimationFrame(drawLabLoop);
    };

    rafId = requestAnimationFrame(drawLabLoop);
    return () => cancelAnimationFrame(rafId);
  }, [raMode]);

  // Verified Inventory State (Category + Industry Filter + Search + Limit 11 + View More Card)
  const [curCat, setCurCat] = useState('all');
  const [curIndustry, setCurIndustry] = useState('all');
  const [curQ, setCurQ] = useState('');

  const filteredCatalog = useMemo(() => {
    const q = curQ.trim().toLowerCase();
    return LOTUS_CATALOG.filter((p) => {
      const cOk = curCat === 'all' || p.cat === curCat;
      const inds = getIndustriesForProduct(p);
      const iOk = curIndustry === 'all' || inds.includes(curIndustry);
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        (p.std || '').toLowerCase().includes(q);
      return cOk && iOk && qOk;
    });
  }, [curCat, curIndustry, curQ]);

  const homeInventorySlice = useMemo(() => filteredCatalog.slice(0, 11), [filteredCatalog]);

  // RFQ Form State
  const [rfqName, setRfqName] = useState('');
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqPhone, setRfqPhone] = useState('');
  const [rfqText, setRfqText] = useState('');
  const [rfqStatus, setRfqStatus] = useState('');
  const [rfqSubmitting, setRfqSubmitting] = useState(false);

  const handleRfqSubmit = async (e) => {
    e.preventDefault();
    setRfqSubmitting(true);
    setRfqStatus('');
    try {
      await apiService.createEnquiry({
        name: rfqName,
        company: rfqCompany,
        email: rfqEmail,
        phone: rfqPhone,
        message: rfqText,
        source: 'website-rfq',
      });
    } catch {
      // Graceful fallback
    }
    setRfqSubmitting(false);
    setRfqStatus('Inquiry logged! Our Mumbai sales desk will respond shortly.');
    if (onNotify) onNotify('Inquiry logged! Our Mumbai sales desk will respond shortly.', 'success');
    setRfqName('');
    setRfqCompany('');
    setRfqEmail('');
    setRfqPhone('');
    setRfqText('');
  };

  const handleWhatsApp = () => {
    const msg = rfqText || 'Hello Lotus Tubes, please share a quote.';
    window.open(`https://wa.me/919867304316?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="d2-root">
      {/* Custom Magnetic Cursor */}
      <div
        ref={cursorRef}
        className={`cursor-follower ${cursorText ? 'active' : ''}`}
        aria-hidden="true"
      >
        <span>{cursorText}</span>
      </div>

      {/* Scroll Ribbon */}
      <div
        className="scroll-ribbon"
        style={{ width: `${scrollPct.toFixed(2)}%` }}
        aria-hidden="true"
      />

      <main>
        {/* SPLIT-SCROLL HERO STAGE (Corporate HQ Pinned Left + 3-Card Internal Scroll Right) */}
        <section className="split-hero" id="split-hero" onWheel={handleSplitHeroWheel}>
          <div className="split-left">
            <div className="hq-showcase-box d2-wm-wrap">
              <img
                src="/assets/lotus-industrial-hq.jpg"
                alt="Lotus Tubes Corporate Headquarters, Manufacturing Plant & Global Import-Export Hub"
                className="hq-showcase-img"
              />
              <Watermark />
              <div className="hq-overlay-badge">
                <img src="/assets/final-logo.png" alt="Lotus Tubes" />
                <div className="hq-overlay-meta">
                  <strong>Global Manufacturing &amp; Export Hub</strong>
                  <span>SS 316L &amp; SS 304 • GIRGAON, MUMBAI</span>
                </div>
              </div>
            </div>
          </div>

          <div className="split-right" ref={splitRightRef}>
            <div className="scroll-story-card white-panel reveal-anim" data-anim="skew-up">
              <div className="d2-wm-wrap">
                <img src="/assets/base/pharma-cleanroom-skid.jpg" alt="Pharma Cleanroom Skid" />
                <Watermark />
              </div>
              <div className="panel-body">
                <span className="tag-pill">01 · PHARMA &amp; WFI</span>
                <h3>ASME BPE Electro-Polished Precision</h3>
                <p>Ra ≤ 0.38 µm internal finish with full EN 10204 3.1 heat traceability for sterile pharmaceutical loops.</p>
              </div>
            </div>

            <div className="scroll-story-card white-panel reveal-anim" data-anim="skew-up">
              <div className="d2-wm-wrap">
                <img src="/assets/industries/dairy.jpg" alt="Dairy and Food Processing" />
                <Watermark />
              </div>
              <div className="panel-body">
                <span className="tag-pill">02 · DAIRY &amp; BEVERAGE</span>
                <h3>CIP-Ready Hygienic Valves &amp; Unions</h3>
                <p>Sanitary butterfly, diaphragm, and 3-piece TC ball valves engineered for rapid washdown and zero dead leg.</p>
              </div>
            </div>

            <div className="scroll-story-card white-panel reveal-anim" data-anim="skew-up">
              <div className="d2-wm-wrap">
                <img src="/assets/base/biotech-tank-hall.jpg" alt="Brewery and Biotech Tank Hall" />
                <Watermark />
              </div>
              <div className="panel-body">
                <span className="tag-pill">03 · BREWERIES &amp; WATER PURIFIER</span>
                <h3>High-Flow Manifolds &amp; Sight Glasses</h3>
                <p>Tri-Clamp sight glasses, spray balls, manholes, and RO water-purifier grade SS 316L piping in ready stock.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3D COVERFLOW STAGE (5 Flagship Cards, Designs-New Transition, Scroll/Drag Control) */}
        <section
          className="parallax-stage coverflow-section"
          id="coverflow"
          style={{ '--parallax-bg': "url('/assets/base/orbital-machining.jpg')" }}
        >
          <div className="stage-scrim" />
          <div className="container stage-content">
            <div className="stage-head reveal-anim" data-anim="fade-up">
              <span className="mono-kicker">INTERACTIVE 3D HARDWARE STAGE</span>
              <h2>Flagship Sanitary Assemblies</h2>
              <p>Scroll or drag across the 3D stage to cycle through our flagship SS 316L &amp; SS 304 hardware.</p>
            </div>

            <div
              className="coverflow-viewport"
              onWheel={handleCoverflowWheel}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onMouseEnter={() => setCursorText('SCROLL / DRAG')}
              onMouseLeave={() => setCursorText('')}
            >
              <div className="coverflow-track">
                {coverflowProducts.map((item, i) => {
                  let offset = i - cfIndex;
                  if (offset > totalCovers / 2) offset -= totalCovers;
                  if (offset < -totalCovers / 2) offset += totalCovers;
                  const abs = Math.abs(offset);
                  const tx = offset * 240;
                  const tz = -abs * 170;
                  const ry = offset * -32;
                  const isActive = abs === 0;
                  return (
                    <div
                      key={item.id}
                      className={`cf-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => setCfIndex(i)}
                      style={{
                        transform: `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${isActive ? 1.04 : 0.85})`,
                        opacity: abs > 2 ? 0 : 1 - abs * 0.28,
                        zIndex: 10 - abs,
                      }}
                    >
                      <div className="cf-img-box d2-wm-wrap">
                        <span className="cf-grade">SS 316L / 304</span>
                        <img
                          src={item.images?.length ? resolveDesign2Img(item.images[0]) : '/assets/final-logo.png'}
                          alt={item.title}
                          loading="lazy"
                        />
                        <Watermark />
                      </div>
                      <div className="cf-meta">
                        {item.cat} • {item.std}
                      </div>
                      <h3 className="cf-title">{item.title}</h3>
                      <p className="cf-spec">{item.desc}</p>
                      <div className="cf-actions">
                        <a href={`/product/${item.id}`} className="cf-inspect-link">
                          3D Inspect &amp; Specs →
                        </a>
                        <a
                          href={`https://wa.me/919867304316?text=${encodeURIComponent(`Hello Lotus Tubes, I need pricing for ${item.title} (${item.std}).`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cf-wa-mini"
                        >
                          💬 RFQ
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cf-dots" aria-label="Coverflow Pagination">
                {coverflowProducts.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cf-dot ${i === cfIndex ? 'active' : ''}`}
                    onClick={() => setCfIndex(i)}
                    aria-label={`View ${item.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* METALLURGICAL SURFACE LAB (3.5s Muted Looping Lab Testing Simulation) */}
        <section className="profiler-section" id="profiler">
          <div className="container profiler-grid">
            <div className="white-panel profiler-info reveal-anim" data-anim="slide-left">
              <span className="mono-kicker dark">METALLURGICAL SURFACE LAB</span>
              <h2>Electro-Polished (EP) vs. Mirror-Polished (MP)</h2>
              <p>Watch our automated 3.5-second optical &amp; stylus profilometry test loop comparing surface roughness ceilings.</p>
              <div className="finish-switch">
                <button
                  type="button"
                  className={`finish-btn ${raMode === 'ep' ? 'active' : ''}`}
                  onClick={() => setRaMode('ep')}
                >
                  EP Finish (Ra ≤ 0.38 µm)
                </button>
                <button
                  type="button"
                  className={`finish-btn ${raMode === 'mp' ? 'active' : ''}`}
                  onClick={() => setRaMode('mp')}
                >
                  MP Finish (Ra ≤ 0.80 µm)
                </button>
              </div>
              <div className="profiler-metrics">
                {raMode === 'ep' ? (
                  <>
                    <div>
                      <strong>0.38 µm Max</strong>
                      <span>Internal Ra Roughness (EP)</span>
                    </div>
                    <div>
                      <strong>100% Passivated</strong>
                      <span>Chrome-Rich Oxide Layer</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <strong>0.80 µm Max</strong>
                      <span>Mechanical Mirror Polish (MP)</span>
                    </div>
                    <div>
                      <strong>180–320 Grit</strong>
                      <span>Hygienic Food &amp; Dairy Grade</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="white-panel profiler-canvas-box reveal-anim" data-anim="slide-right">
              <canvas ref={raCanvasRef} id="raCanvas" width="560" height="260" />
              <div className="canvas-caption">
                <span>Live Lab Testing Glimpse (Muted • 3.5s Continuous Loop)</span>
                <span>1000× Magnification</span>
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED INVENTORY (11 Products + 1 View More Card + Industry Filter) */}
        <section className="catalogue-band" id="catalogue">
          <div className="container">
            <div className="stage-head dark reveal-anim" data-anim="fade-up">
              <span className="mono-kicker dark">VERIFIED INVENTORY</span>
              <h2>Sanitary Product Families</h2>
              <p>Filter by category or industry, then open any product for its full technical specification page.</p>
            </div>

            <div className="filter-bar reveal-anim" data-anim="fade-up">
              <div className="tabs">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`tab ${curCat === tab.id ? 'active' : ''}`}
                    onClick={() => setCurCat(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="filter-controls-right">
                <select
                  className="industry-select"
                  value={curIndustry}
                  onChange={(e) => setCurIndustry(e.target.value)}
                  aria-label="Filter products by industry"
                >
                  <option value="all">All Industries</option>
                  {DESIGN2_INDUSTRIES.map((ind) => (
                    <option key={ind.id} value={ind.slug}>
                      {ind.name}
                    </option>
                  ))}
                </select>

                <input
                  type="search"
                  className="search-field"
                  value={curQ}
                  onChange={(e) => setCurQ(e.target.value)}
                  placeholder="Filter by valve, pipe, standard..."
                  aria-label="Filter products"
                />
              </div>
            </div>

            <div className="prism-grid">
              {homeInventorySlice.map((p) => {
                const indNames = getIndustryNamesForProduct(p);
                return (
                  <article key={p.id} className="white-panel p-card">
                    <a href={`/product/${p.id}`} className="p-card-img d2-wm-wrap">
                      <img
                        src={p.images?.length ? resolveDesign2Img(p.images[0]) : '/assets/final-logo.png'}
                        alt={p.title}
                        loading="lazy"
                      />
                      <Watermark />
                    </a>
                    <div className="p-card-body">
                      <h3>{p.title}</h3>
                      <small>
                        {p.std} · {p.sizes}
                      </small>
                      <p>{p.desc}</p>
                      <div className="p-ind-tags">
                        {indNames.map((name) => (
                          <span key={name} className="p-ind-tag">
                            {name}
                          </span>
                        ))}
                      </div>
                      <div className="p-card-btns">
                        <a href={`/product/${p.id}`} className="p-btn navy">
                          View Product →
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Last Card: View More -> Redirects to /products */}
              <a href="/products" className="white-panel p-card p-card-view-more">
                <span className="mono-kicker">ALL {LOTUS_CATALOG.length}+ FAMILIES</span>
                <h3>View More Products →</h3>
                <p>Explore the complete Lotus Tubes sanitary catalogue with all categories and industry filters.</p>
                <span className="cta-white">Open Full Catalogue</span>
              </a>
            </div>
          </div>
        </section>

        {/* INDUSTRIES WE SERVE (Single Clickable Industry Cards Only) */}
        <section
          className="parallax-stage gallery-section"
          id="gallery"
          style={{ '--parallax-bg': "url('/assets/base/surface-finish-progression.jpg')" }}
        >
          <div className="stage-scrim" />
          <div className="container stage-content">
            <div className="stage-head reveal-anim" data-anim="fade-up">
              <span className="mono-kicker">INDUSTRIES WE SERVE</span>
              <h2>Engineered for Every Hygienic Vertical</h2>
              <p>Click any industry below to explore its dedicated specification page and matching sanitary components.</p>
            </div>

            <div className="masonry-strip">
              {INDUSTRIES.map((ind) => {
                const slug = ind.slug || ind.id;
                return (
                  <a
                    key={slug}
                    href={`/industries/${slug}`}
                    className="white-panel m-card"
                  >
                    <div className="d2-wm-wrap">
                      <img src={ind.image} alt={ind.name} loading="lazy" />
                      <Watermark />
                    </div>
                    <figcaption>
                      <span>{ind.name}</span>
                      <span>Explore →</span>
                    </figcaption>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* RFQ SECTION */}
        <section className="rfq-section" id="rfq">
          <div className="container rfq-layout">
            <div className="white-panel rfq-brand-card reveal-anim" data-anim="slide-left">
              <img src="/assets/final-logo.png" alt="Lotus Tubes" className="rfq-logo" />
              <h3>Lotus Tubes — Mumbai</h3>
              <p>Girgaon, Mumbai 400004, India</p>
              <p>
                <strong>Tel / WhatsApp:</strong>{' '}
                <a href="tel:+919867304316">+91 9867304316</a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:sales@lotustubes.com">sales@lotustubes.com</a>
              </p>
              <div className="vertical-pills">
                <span>Dairy</span>
                <span>Pharma</span>
                <span>Food &amp; Beverage</span>
                <span>Breweries</span>
                <span>Water Purifier</span>
              </div>
            </div>

            <form className="white-panel rfq-box reveal-anim" onSubmit={handleRfqSubmit} data-anim="slide-right">
              <h3>Submit Engineering RFQ</h3>
              <div className="two-col">
                <input
                  type="text"
                  required
                  value={rfqName}
                  onChange={(e) => setRfqName(e.target.value)}
                  placeholder="Your Name *"
                />
                <input
                  type="text"
                  required
                  value={rfqCompany}
                  onChange={(e) => setRfqCompany(e.target.value)}
                  placeholder="Company Name *"
                />
              </div>
              <div className="two-col">
                <input
                  type="email"
                  required
                  value={rfqEmail}
                  onChange={(e) => setRfqEmail(e.target.value)}
                  placeholder="Work Email *"
                />
                <input
                  type="tel"
                  required
                  value={rfqPhone}
                  onChange={(e) => setRfqPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                />
              </div>
              <textarea
                id="rfqText"
                rows="4"
                required
                value={rfqText}
                onChange={(e) => setRfqText(e.target.value)}
                placeholder="Specify OD, Grade (SS 316L / 304), standard, and quantity..."
              />
              <div className="rfq-btns">
                <button type="submit" className="cta-magenta" disabled={rfqSubmitting}>
                  {rfqSubmitting ? 'Sending...' : 'Send Inquiry'}
                </button>
                <button type="button" className="cta-navy" onClick={handleWhatsApp}>
                  WhatsApp Direct ↗
                </button>
              </div>
              {rfqStatus && <p className="rfq-status">{rfqStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="prism-footer">
        <div className="container footer-flex">
          <div className="white-logo-plaque small">
            <img src="/assets/final-logo.png" alt="Lotus Tubes" />
          </div>
          <p>© 2026 Lotus Tubes (Lotus Impex). Sanitary Stainless Steel Engineering.</p>
        </div>
      </footer>
    </div>
  );
};

export default Design2HomeView;
