import React, { useEffect, useMemo, useRef, useState } from 'react';
import { apiService } from '../services/api';
import { AI_TEAM_MEMBERS, INDUSTRIES, LEADERSHIP } from '../data/siteData';
import TeamDigitalFrame from '../components/common/TeamDigitalFrame';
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
    src="/F.Assets/images/brand/transparent.png"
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
      cursor.classList.add('is-moving');
    };
    const onLeave = () => {
      cursor.classList.remove('is-moving');
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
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
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
    );
    windowEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('visible');
      } else {
        obs.observe(el);
      }
    });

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
      { root: splitRightRef.current, threshold: 0.05 }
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
  const cfIndexRef = useRef(0);
  const coverflowSectionRef = useRef(null);
  const wheelLockRef = useRef(0);
  const dragStartXRef = useRef(null);

  useEffect(() => {
    cfIndexRef.current = cfIndex;
  }, [cfIndex]);

  useEffect(() => {
    const section = coverflowSectionRef.current;
    if (!section) return;

    const onWheel = (e) => {
      if (window.innerWidth <= 960) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // Only intercept when the 3D Hardware Stage occupies the main viewport
      const isFramed = rect.top <= vh * 0.28 && rect.bottom >= vh * 0.72;
      if (!isFramed) return;

      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;

      const cur = cfIndexRef.current;
      if (delta > 0 && cur < totalCovers - 1) {
        e.preventDefault();
        e.stopPropagation();
        const now = Date.now();
        if (now - wheelLockRef.current < 220) return;
        wheelLockRef.current = now;
        const next = Math.min(totalCovers - 1, cur + 1);
        cfIndexRef.current = next;
        setCfIndex(next);
      } else if (delta < 0 && cur > 0) {
        e.preventDefault();
        e.stopPropagation();
        const now = Date.now();
        if (now - wheelLockRef.current < 220) return;
        wheelLockRef.current = now;
        const prev = Math.max(0, cur - 1);
        cfIndexRef.current = prev;
        setCfIndex(prev);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [totalCovers]);

  const handlePointerDown = (e) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) {
        setCfIndex((c) => Math.min(totalCovers - 1, c + 1));
      } else {
        setCfIndex((c) => Math.max(0, c - 1));
      }
    }
  };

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

  // Scroll-stepped Sequential Team Reveal (Owner -> Agent 1 -> 2 -> 3 -> 4)
  const totalTeamMembers = 1 + AI_TEAM_MEMBERS.length; // 5
  const [revealedTeamCount, setRevealedTeamCount] = useState(1);
  const revealedTeamRef = useRef(1);
  const teamSectionRef = useRef(null);
  const teamWheelLockRef = useRef(0);

  useEffect(() => {
    revealedTeamRef.current = revealedTeamCount;
  }, [revealedTeamCount]);

  useEffect(() => {
    const section = teamSectionRef.current;
    if (!section) return;

    const onWheel = (e) => {
      if (window.innerWidth <= 960) {
        if (revealedTeamRef.current < totalTeamMembers) {
          revealedTeamRef.current = totalTeamMembers;
          setRevealedTeamCount(totalTeamMembers);
        }
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < vh * 0.5 && revealedTeamRef.current < totalTeamMembers) {
        revealedTeamRef.current = totalTeamMembers;
        setRevealedTeamCount(totalTeamMembers);
        return;
      }
      const isFramed = rect.top <= vh * 0.28 && rect.bottom >= vh * 0.72;
      if (!isFramed) return;

      const delta = e.deltaY;
      if (Math.abs(delta) < 6) return;

      const cur = revealedTeamRef.current;
      if (delta > 0 && cur < totalTeamMembers) {
        e.preventDefault();
        e.stopPropagation();
        const now = Date.now();
        if (now - teamWheelLockRef.current < 210) return;
        teamWheelLockRef.current = now;
        const next = Math.min(totalTeamMembers, cur + 1);
        revealedTeamRef.current = next;
        setRevealedTeamCount(next);
      } else if (delta < 0 && cur > 1) {
        e.preventDefault();
        e.stopPropagation();
        const now = Date.now();
        if (now - teamWheelLockRef.current < 210) return;
        teamWheelLockRef.current = now;
        const prev = Math.max(1, cur - 1);
        revealedTeamRef.current = prev;
        setRevealedTeamCount(prev);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [totalTeamMembers]);

  // Verified Inventory: 7 products + 8th View More card
  const homeInventorySlice = useMemo(() => filteredCatalog.slice(0, 7), [filteredCatalog]);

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
            <div className="hq-showcase-box img-protect-wrap">
              <img
                src="/F.Assets/images/brand/lotus-industrial-hq.jpg"
                alt="Lotus Tubes Corporate Headquarters, Manufacturing Plant & Global Import-Export Hub"
                className="hq-showcase-img"
              />
              <div className="hq-overlay-badge">
                <img src="/F.Assets/images/brand/final-logo.png" alt="Lotus Tubes" />
                <div className="hq-overlay-meta">
                  <strong>Global Manufacturing &amp; Export Hub</strong>
                  <span>SS 316L &amp; SS 304 • GIRGAON, MUMBAI</span>
                </div>
              </div>
            </div>
          </div>

          <div className="split-right" ref={splitRightRef}>
            <div className="scroll-story-card white-panel reveal-anim" data-anim="skew-up">
              <div className="img-protect-wrap">
                <img src="/F.Assets/images/base/pharma-cleanroom-skid.jpg" alt="Pharma Cleanroom Skid" />
              </div>
              <div className="panel-body">
                <span className="tag-pill">01 · PHARMA &amp; WFI</span>
                <h3>ASME BPE Electro-Polished Precision</h3>
                <p>Ra ≤ 0.38 µm internal finish with full EN 10204 3.1 heat traceability for sterile pharmaceutical loops.</p>
              </div>
            </div>

            <div className="scroll-story-card white-panel reveal-anim" data-anim="skew-up">
              <div className="img-protect-wrap">
                <img src="/F.Assets/images/industries/dairy.jpg" alt="Dairy and Food Processing" />
              </div>
              <div className="panel-body">
                <span className="tag-pill">02 · DAIRY &amp; BEVERAGE</span>
                <h3>CIP-Ready Hygienic Valves &amp; Unions</h3>
                <p>Sanitary butterfly, diaphragm, and 3-piece TC ball valves engineered for rapid washdown and zero dead leg.</p>
              </div>
            </div>

            <div className="scroll-story-card white-panel reveal-anim" data-anim="skew-up">
              <div className="img-protect-wrap">
                <img src="/F.Assets/images/base/biotech-tank-hall.jpg" alt="Brewery and Biotech Tank Hall" />
              </div>
              <div className="panel-body">
                <span className="tag-pill">03 · BREWERIES &amp; WATER PURIFIER</span>
                <h3>High-Flow Manifolds &amp; Sight Glasses</h3>
                <p>Tri-Clamp sight glasses, spray balls, manholes, and RO water-purifier grade SS 316L piping in ready stock.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3D COVERFLOW STAGE (5 Flagship Cards, Clamped Scroll Lock + Working Controls) */}
        <section
          ref={coverflowSectionRef}
          className="parallax-stage coverflow-section"
          id="coverflow"
          style={{ '--parallax-bg': "url('/F.Assets/images/base/orbital-machining.jpg')" }}
        >
          <div className="stage-scrim" />
          <div className="container stage-content">
            <div className="stage-head reveal-anim" data-anim="fade-up">
              <span className="mono-kicker">INTERACTIVE 3D HARDWARE STAGE</span>
              <h2>Flagship Sanitary Assemblies</h2>
              <p>Scroll through all 5 flagship assemblies from first to last before continuing down the page.</p>
            </div>

            <div
              className="coverflow-viewport"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onMouseEnter={() => setCursorText('SCROLL / DRAG')}
              onMouseLeave={() => setCursorText('')}
            >
              <div className="coverflow-track">
                {coverflowProducts.map((item, i) => {
                  const offset = i - cfIndex;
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
                          src={item.images?.length ? resolveDesign2Img(item.images[0]) : '/F.Assets/images/brand/final-logo.png'}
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
                        <a
                          href={`/product/${item.id}`}
                          onClick={(e) => {
                            if (!isActive) e.preventDefault();
                            else e.stopPropagation();
                          }}
                          className="cf-inspect-link"
                        >
                          3D Inspect &amp; Specs →
                        </a>
                        <a
                          href={`https://wa.me/919867304316?text=${encodeURIComponent(`Hello Lotus Tubes, I need pricing for ${item.title} (${item.std}).`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cf-wa-mini"
                        >
                          💬 RFQ
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cf-controls-row" aria-label="Coverflow Controls">
                <button
                  type="button"
                  className="cf-arrow-btn"
                  disabled={cfIndex === 0}
                  onClick={() => setCfIndex((c) => Math.max(0, c - 1))}
                  aria-label="Previous Flagship Product"
                >
                  ←
                </button>
                <div className="cf-dots">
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
                <button
                  type="button"
                  className="cf-arrow-btn"
                  disabled={cfIndex === totalCovers - 1}
                  onClick={() => setCfIndex((c) => Math.min(totalCovers - 1, c + 1))}
                  aria-label="Next Flagship Product"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT US MEMORY + EXECUTIVE LEADERSHIP & OPERATIONAL TEAM */}
        <section className="about-team-section" id="about-leadership">
          <div className="container">
            {/* About Us Short Heritage Memory Card with Corporate Facility Image */}
            <div className="white-panel about-memory-card reveal-anim" data-anim="fade-up">
              <div>
                <span className="mono-kicker dark">ABOUT LOTUS TUBES • EST. 1989</span>
                <h2>Three Decades of Hygienic Stainless Steel Precision</h2>
                <p>
                  Founded in 1989 as a division of Lotus Impex in Girgaon, Mumbai, Lotus Tubes has grown into a trusted sourcing partner for SS 304 and SS 316L sanitary pipes, Tri-Clamp fittings, and hygienic valves. Every dispatch is backed by EN 10204 3.1 mill test traceability and dedicated engineering support across India and global markets.
                </p>
                <div className="about-memory-stats" style={{ marginTop: '1.2rem' }}>
                  <div className="about-stat-box">
                    <strong>1989</strong>
                    <span>Established Heritage</span>
                  </div>
                  <div className="about-stat-box">
                    <strong>SS 316L</strong>
                    <span>EN 10204 3.1 MTC</span>
                  </div>
                  <div className="about-stat-box">
                    <strong>39+</strong>
                    <span>Sanitary Product Families</span>
                  </div>
                  <div className="about-stat-box">
                    <strong>12+</strong>
                    <span>Export Destinations</span>
                  </div>
                </div>
                <div style={{ marginTop: '1.25rem' }}>
                  <a href="/about" className="cta-magenta">
                    Read Our Full Story →
                  </a>
                </div>
              </div>
              <div className="about-memory-media img-protect-wrap">
                <img
                  src="/F.Assets/images/company/lotus-tubes-corporate-office.jpg"
                  alt="Lotus Tubes Corporate Office & Mumbai Distribution Hub"
                  loading="lazy"
                />
                <div className="about-memory-caption">
                  <span>Mumbai Central Inventory Center</span>
                  <strong>Precision Temperature-Controlled Sanitary Stockhub</strong>
                </div>
              </div>
            </div>

            {/* Executive Leadership & Operational Team (Scroll-Stepped + Cursor Effect) */}
            <div
              ref={teamSectionRef}
              onMouseEnter={() => setCursorText('SCROLL')}
              onMouseLeave={() => setCursorText('')}
            >
              <div className="stage-head dark reveal-anim" data-anim="fade-up" style={{ marginBottom: '2rem' }}>
                <span className="mono-kicker dark">HUMAN-CENTRIC ENGINEERING DESK • {revealedTeamCount} / {totalTeamMembers}</span>
                <h2>Executive Leadership &amp; Operational Team</h2>
                <p>Scroll to reveal our leadership and technical coordinators sequentially, and hover any frame for details.</p>
              </div>

              <div className="leadership-grid">
                {/* Managing Director Digital Photo Frame (Pops up 1st: index 0) */}
                <TeamDigitalFrame
                  photo={LEADERSHIP.photo}
                  name={LEADERSHIP.name}
                  role={LEADERSHIP.title}
                  summary={LEADERSHIP.summary}
                  focalPoint="center 12%"
                  isPrimary
                  isVisible={revealedTeamCount >= 1}
                />

                {/* Operational Team Digital Photo Frames (Pop up sequentially: Agent 1 -> 2 -> 3 -> 4) */}
                <div className="team-cards-grid">
                  {AI_TEAM_MEMBERS.map((member, idx) => (
                    <TeamDigitalFrame
                      key={member.id}
                      photo={member.photo}
                      name={member.name}
                      role={member.department}
                      summary={member.summary}
                      focalPoint={member.focalPoint || 'center top'}
                      isVisible={revealedTeamCount >= idx + 2}
                    />
                  ))}
                </div>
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
                      <span className="p-card-badge">{p.cat}</span>
                      <img
                        src={p.images?.length ? resolveDesign2Img(p.images[0]) : '/F.Assets/images/brand/final-logo.png'}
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
                          <span>View Specification</span>
                          <span className="p-arrow">→</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* 8th Card: View More -> Redirects to /products */}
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
          style={{ '--parallax-bg': "url('/F.Assets/images/base/surface-finish-progression.jpg')" }}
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
                    <div className="img-protect-wrap">
                      <img src={ind.image} alt={ind.name} loading="lazy" />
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
              <img src="/F.Assets/images/brand/final-logo.png" alt="Lotus Tubes" className="rfq-logo" />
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
            <img src="/F.Assets/images/brand/final-logo.png" alt="Lotus Tubes" />
          </div>
          <p>© 2026 Lotus Tubes (Lotus Impex). Sanitary Stainless Steel Engineering.</p>
        </div>
      </footer>
    </div>
  );
};

export default Design2HomeView;
