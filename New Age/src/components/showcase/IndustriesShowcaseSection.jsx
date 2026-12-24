import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INDUSTRIES } from '../../data/siteData';
import { LOTUS_CATALOG, resolveDesign2Img } from '../../data/design2Catalog';

const INDUSTRY_CONFIG = {
  pharmaceutical: {
    tint: '8 44 78',
    fluid: '#7cc4ff',
    headline: 'Pharmaceutical',
    steps: ['WFI Loop', 'Bioreactor', 'Diaphragm', 'Tri-Clamp', 'SIP Clean'],
    products: ['ss-ep-pipe', 'stainless-steel-diaphgram-valve-tc-end', 'ss-daiphgram-valve-casting'],
  },
  biotechnology: {
    tint: '12 36 74',
    fluid: '#67e8f9',
    headline: 'Biotechnology',
    steps: ['Buffer Prep', 'Fermenter', 'Aseptic Valve', 'EP Spool', 'Sterile Fill'],
    products: ['ss-ep-pipe', 'ss-pnuematic-diaphgram-valve', 'ss-concentric-reducer'],
  },
  dairy: {
    tint: '10 44 110',
    fluid: '#fdf8ea',
    headline: 'Dairy',
    steps: ['Reception', 'Pasteuriser', 'Homogeniser', 'Filler', 'CIP Return'],
    products: ['ss-butterfly-valve', 'ss-butwelded-elbow', 'ss-mp-pipe-tc-clamp'],
  },
  'food-processing': {
    tint: '26 32 48',
    fluid: '#fca5a5',
    headline: 'Food Processing',
    steps: ['Batching', 'Mixer Skid', 'Ball Valve', 'Transfer Line', 'Washdown'],
    products: ['ss-mp-pipe', 'ss-3pcs-ball-valve-tc-end', 'ss-butwelded-elbow'],
  },
  'food-beverage': {
    tint: '30 32 40',
    fluid: '#f4703c',
    headline: 'Food & Beverages',
    steps: ['Syrup Room', 'Blending', 'Sanitary Tee', 'Bottling', 'CIP Loop'],
    products: ['ss-3pcs-ball-valve-tc-end', 'ss-equal-tee', 'ss-pnuematic-butterfly-valve'],
  },
  breweries: {
    tint: '62 28 12',
    fluid: '#f0a13a',
    headline: 'Brewery',
    steps: ['Mash Tun', 'Wort Kettle', 'Fermenter', 'Sight Glass', 'Spray CIP'],
    products: ['ss-spray-ball-valve', 'ss-slight-glass-tc-end', 'ss-butterfly-valve'],
  },
  'water-treatment': {
    tint: '7 38 72',
    fluid: '#60a5fa',
    headline: 'Water & WFI',
    steps: ['RO Feed', 'Polishing', 'Check Valve', 'Distribution', 'Sanitise'],
    products: ['ss-ep-pipe', 'ss-non-return-valve', 'ss-concentric-reducer'],
  },
  chemical: {
    tint: '24 26 52',
    fluid: '#a78bfa',
    headline: 'Chemical',
    steps: ['Reactor Feed', 'Bar-Stock Valve', 'Flush Drain', 'Manifold', 'Recovery'],
    products: ['ss-ball-valve-bar-stock', 'ss-flush-bottom-diaphgram-valve', 'ss-manhole'],
  },
};

const VesselIcon = ({ index, state }) => {
  const isFull = state.includes('is-full');
  const fluidY = isFull ? 18 : 66;
  return (
    <svg viewBox="0 0 64 72" className="le-vessel" aria-hidden="true">
      <defs>
        <clipPath id={`le-vclip-${index}`}>
          <rect x="12" y="12" width="40" height="48" rx="8" />
        </clipPath>
      </defs>
      <rect x="12" y="12" width="40" height="48" rx="8" className="is-glass" />
      <g clipPath={`url(#le-vclip-${index})`}>
        <rect
          x="10"
          y={fluidY}
          width="44"
          height="54"
          className="is-fluid"
          style={{ transition: 'y 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </g>
      <rect x="12" y="12" width="40" height="48" rx="8" />
      <path d="M24 12V6h16v6M32 60v8M18 68h28" className="is-detail" />
      {index === 1 && <path d="M18 28h28M18 42h28" className="is-detail" />}
      {index === 2 && <circle cx="32" cy="36" r="8" className="is-detail" />}
      {index === 3 && <path d="M22 24l20 24M42 24L22 48" className="is-detail" />}
      {index === 4 && <path d="M32 20v14M26 30l6 6 6-6" className="is-detail" />}
    </svg>
  );
};

export const IndustriesShowcaseSection = ({ onNavigate }) => {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeStop, setActiveStop] = useState(2);
  const [userLocked, setUserLocked] = useState(false);

  // Scroll-driven industry + process-line progression
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const total = Math.max(1, el.offsetHeight - vh);
      const p = Math.min(1, Math.max(0, -rect.top / total));

      if (!userLocked) {
        const idx = Math.min(INDUSTRIES.length - 1, Math.floor(p * INDUSTRIES.length));
        setActiveIdx(idx);
        const localP = (p * INDUSTRIES.length) % 1;
        setActiveStop(Math.min(4, Math.floor(localP * 5)));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [userLocked]);

  // Subtle auto-fill animation across the 5 process stops when tab is clicked
  useEffect(() => {
    if (reducedMotion || !userLocked) return undefined;
    const timer = setInterval(() => {
      setActiveStop((s) => (s + 1) % 5);
    }, 1100);
    return () => clearInterval(timer);
  }, [reducedMotion, userLocked]);

  const current = INDUSTRIES[activeIdx] || INDUSTRIES[0];
  const cfg = INDUSTRY_CONFIG[current.id] || INDUSTRY_CONFIG.pharmaceutical;
  const matchedProducts = cfg.products
    .map((pid) => LOTUS_CATALOG.find((item) => item.id === pid))
    .filter(Boolean);

  const pipeProgress = (activeStop + 1) / cfg.steps.length;

  return (
    <section
      ref={trackRef}
      className="le-film-track"
      id="industries"
      aria-label="Industries Served"
      style={{
        '--film-tint': cfg.tint,
        '--film-fluid': cfg.fluid,
      }}
    >
      <div className="le-film-stage">
        {/* Full-bleed watermark-free animated Ken Burns industry photography */}
        <div className="le-film-media" aria-hidden="true">
          <motion.img
            key={current.image}
            src={current.image}
            alt=""
            initial={reducedMotion ? false : { scale: 1.08, opacity: 0.7 }}
            animate={reducedMotion ? undefined : { scale: 1.0, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="le-film-bg-img"
          />
          <div className="le-film-grade" />
        </div>

        <div className="le-container le-film-inner">
          {/* Top Row: Headline + Interactive Business/Industry Tabs */}
          <div className="le-film-top">
            <div>
              <span className="le-kicker" style={{ color: 'var(--film-fluid)' }}>
                05 · INDUSTRIES &amp; PROCESS LINES
              </span>
              <h2 className="le-film-lead">
                Built for the plants that feed, heal, and purify.
              </h2>
            </div>

            <div className="le-film-tabs" role="tablist" aria-label="Industries served">
              {INDUSTRIES.map((ind, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={isActive ? 'is-on' : ''}
                    onClick={() => {
                      setUserLocked(true);
                      setActiveIdx(idx);
                      setActiveStop(0);
                    }}
                  >
                    {ind.name.replace(' Processing', '').replace(' & Sterile Process', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center/Bottom Row: Giant Animated Title + Floating Matching Product Cutouts */}
          <div className="le-film-row">
            <motion.div
              key={current.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="le-film-name"
            >
              <h3>{cfg.headline}</h3>
              <p>{current.overview || current.summary}</p>
              <div className="le-film-meta-row">
                {Array.isArray(current.standards) &&
                  current.standards.slice(0, 3).map((std) => (
                    <span key={std} className="le-film-std le-mono">
                      {std}
                    </span>
                  ))}
                <a
                  href={`/industries/${current.slug || current.id}`}
                  className="le-film-cta"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(`/industries/${current.slug || current.id}`);
                    }
                  }}
                >
                  Explore {cfg.headline} →
                </a>
              </div>
            </motion.div>

            <ul className="le-film-parts" aria-label={`Recommended components for ${current.name}`}>
              {matchedProducts.map((prod) => (
                <li key={prod.id}>
                  <a
                    href={`/product/${prod.id}`}
                    className="le-film-part"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(`/product/${prod.id}`);
                      }
                    }}
                  >
                    <span className="le-film-part-img">
                      <img
                        src={prod.images?.length ? resolveDesign2Img(prod.images[0]) : current.image}
                        alt={prod.title}
                        loading="lazy"
                      />
                    </span>
                    <span className="le-film-part-title">{prod.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Animated 5-Stop Process Pipeline */}
          <div className="le-line" aria-label={`${cfg.headline} hygienic process flow`}>
            <div className="le-line-pipe" aria-hidden="true">
              <span
                style={{
                  transform: `scaleX(${pipeProgress})`,
                }}
              />
            </div>
            {cfg.steps.map((stepLabel, sIdx) => {
              const state =
                sIdx === activeStop
                  ? 'is-full is-now'
                  : sIdx < activeStop
                  ? 'is-full'
                  : '';
              return (
                <button
                  key={stepLabel}
                  type="button"
                  className={`le-line-stop ${state}`}
                  onClick={() => {
                    setUserLocked(true);
                    setActiveStop(sIdx);
                  }}
                >
                  <VesselIcon index={sIdx} state={state} />
                  <span className="le-line-name le-mono">{stepLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesShowcaseSection;
