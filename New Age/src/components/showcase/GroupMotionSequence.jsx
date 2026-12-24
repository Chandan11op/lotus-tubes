import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LOTUS_CATALOG } from '../../data/design2Catalog';

const GROUP_ENTITIES = [
  {
    id: 'lotus-impex',
    year: '1989',
    step: '01',
    name: 'Lotus Impex',
    tag: 'FOUNDATION · MUMBAI',
    headline: 'Metallurgical Integrity From Day One',
    desc: 'Established in Girgaon, Mumbai as a dedicated stainless steel supply enterprise built on verified alloy grades and personal client accountability.',
    metrics: ['Est. 1989', 'Girgaon, Mumbai', 'SS 304 / 316L'],
    isFinal: false,
  },
  {
    id: 'lotus-exports',
    year: '1998',
    step: '02',
    name: 'Lotus International',
    tag: 'GLOBAL CORRIDORS · DIN & SMS',
    headline: 'Cross-Border Hygienic Supply Lines',
    desc: 'Expanded into international trade corridors supplying DIN 11850, SMS 1145, and BS 4825 dimensional stainless steel assemblies to overseas process plants.',
    metrics: ['DIN / SMS / BS', 'Export Ready', 'EN 10204 3.1'],
    isFinal: false,
  },
  {
    id: 'lotus-valves',
    year: '2008',
    step: '03',
    name: 'Lotus Fluid Control',
    tag: 'VALVES & ACTUATION · 3-A / BPE',
    headline: 'Zero Dead-Leg Process Engineering',
    desc: 'Broadened engineering supply beyond pipes and fittings into hygienic butterfly, diaphragm, 3-piece TC ball valves, and CIP tank cleaning components.',
    metrics: ['Sanitary Valves', 'Tri-Clamp Hardware', 'CIP / SIP Rated'],
    isFinal: false,
  },
  {
    id: 'lotus-tubes',
    year: '2026',
    step: '04',
    name: 'Lotus Tubes',
    tag: 'FLAGSHIP DIVISION · FULL LINE',
    headline: 'Complete Sanitary Tubes, Fittings & Valves',
    desc: 'Our specialized sanitary stainless steel division uniting electropolished (Ra ≤ 0.38 µm) tubing, fittings, gaskets, and valves for pharma, dairy, food & water lines.',
    metrics: [`${LOTUS_CATALOG.length} Product Families`, 'Ra ≤ 0.38 µm EP', 'All Products Below ↓'],
    isFinal: true,
  },
];

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export const GroupMotionSequence = ({ onExploreAll }) => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [userLocked, setUserLocked] = useState(false);

  // Scroll-driven progression across the 4 group milestones, ending on Lotus Tubes
  useEffect(() => {
    if (userLocked) return undefined;
    const el = sectionRef.current;
    if (!el) return undefined;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const total = Math.max(1, el.offsetHeight - vh);
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const idx = Math.min(GROUP_ENTITIES.length - 1, Math.floor(progress * GROUP_ENTITIES.length));
      setActiveIdx(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [userLocked]);

  const active = GROUP_ENTITIES[activeIdx] || GROUP_ENTITIES[GROUP_ENTITIES.length - 1];
  const pipeProgress = (activeIdx + 1) / GROUP_ENTITIES.length;

  return (
    <section
      ref={sectionRef}
      className="le-group-track"
      id="group-evolution"
      aria-label="Lotus Group Evolution ending with Lotus Tubes"
    >
      <div className="le-group-sticky">
        {/* Background Giant Rolling Year Odometer (Inspired by lotus-impex.vercel.app) */}
        <div className="le-years-backdrop" aria-hidden="true">
          <div className="le-years-reel">
            {active.year.split('').map((digit, slotIdx) => (
              <span key={slotIdx} className="le-years-slot">
                <span
                  className="le-years-strip"
                  style={{
                    transform: `translateY(${-Number(digit) * 10}%)`,
                    transitionDelay: reducedMotion ? '0ms' : `${slotIdx * 45}ms`,
                  }}
                >
                  {DIGITS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="le-container le-group-inner">
          <div className="le-group-top">
            <div>
              <span className="le-kicker">GROUP HERITAGE · SEQUENCE TO LOTUS TUBES</span>
              <h2 className="le-sec-title" style={{ fontSize: 'clamp(36px, 4.4vw, 66px)' }}>
                Built Across Decades.<br />
                <span style={{ color: '#2f63ff' }}>Unified As Lotus Tubes.</span>
              </h2>
            </div>
            <p className="le-sec-sub" style={{ maxWidth: '380px' }}>
              Scroll or select each chapter of our enterprise evolution — culminating in Lotus Tubes and our complete
              sanitary product catalogue.
            </p>
          </div>

          {/* Horizontal Animated Pipeline + Company Nodes */}
          <div className="le-pipeline" role="tablist" aria-label="Lotus Group Entities">
            <div className="le-pipeline-rail" aria-hidden="true">
              <motion.div
                className="le-pipeline-fill"
                animate={{ scaleX: pipeProgress }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </div>

            <div className="le-pipeline-nodes">
              {GROUP_ENTITIES.map((entity, idx) => {
                const isActive = idx === activeIdx;
                const isDone = idx <= activeIdx;
                return (
                  <button
                    key={entity.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`le-pipe-node ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''} ${
                      entity.isFinal ? 'is-final' : ''
                    }`}
                    onClick={() => {
                      setUserLocked(true);
                      setActiveIdx(idx);
                    }}
                  >
                    <span className="le-pipe-dot">
                      <span className="le-pipe-step">{entity.step}</span>
                    </span>
                    <span className="le-pipe-year le-mono">{entity.year}</span>
                    <span className="le-pipe-name">{entity.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Entity Kinetic Stage */}
          <div className="le-group-stage">
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0.85, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
              className={`le-group-card ${active.isFinal ? 'is-lotus-tubes' : ''}`}
            >
                <div className="le-group-card-left">
                  <span className="le-mono le-group-tag">{active.tag}</span>
                  <h3 className="le-group-entity-title">{active.name}</h3>
                  <p className="le-group-headline">{active.headline}</p>
                  <p className="le-group-desc">{active.desc}</p>
                </div>

                <div className="le-group-card-right">
                  <div className="le-group-pills">
                    {active.metrics.map((m) => (
                      <span key={m} className="le-group-pill le-mono">
                        {m}
                      </span>
                    ))}
                  </div>

                  {active.isFinal ? (
                    <a
                      href="#catalogue"
                      className="le-btn fill"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onExploreAll) onExploreAll();
                        else document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      View All Lotus Tubes Products ↓
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="le-btn line"
                      onClick={() => {
                        setUserLocked(true);
                        setActiveIdx((prev) => Math.min(GROUP_ENTITIES.length - 1, prev + 1));
                      }}
                    >
                      Next Chapter →
                    </button>
                  )}
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GroupMotionSequence;
