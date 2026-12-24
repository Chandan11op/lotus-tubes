import React, { useEffect, useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, Search, X, ArrowUpRight } from 'lucide-react';
import { CONFIG } from '../../data/siteData';

const TOP_NAV_SECTIONS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Disciplines', href: '#services' },
  { id: 'group', label: 'Group', href: '#group' },
  { id: 'catalogue', label: 'Catalogue', href: '#catalogue' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'contact', label: 'Mumbai Desk', href: '#contact' },
];

const DRAWER_LINKS = [
  { label: 'Overview Showcase', href: '/', hash: '#top' },
  { label: 'Full Product Catalogue', href: '/products' },
  { label: 'Sanitary Pipes & Tubes', href: '/category/sanitary-pipes' },
  { label: 'Sanitary Fittings & Bends', href: '/category/sanitary-fittings' },
  { label: 'Tri-Clamp & Unions', href: '/category/tri-clamp' },
  { label: 'Manual & Actuated Valves', href: '/category/manual-valves' },
  { label: 'Process Industries', href: '/industries' },
  { label: 'Quality & MTC Docs', href: '/quality' },
  { label: 'About Lotus Tubes', href: '/about' },
  { label: 'Request Formal Quote', href: '/quote' },
  { label: 'Contact Mumbai Desk', href: '/contact' },
];

export const EditorialNav = ({ onOpenSearch, onOpenEnquiry, onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [hoveredSection, setHoveredSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const pillId = useId();

  // Track active scroll section + overall page scroll progress hairline
  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY || 0;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 24);
      setScrollProgress(Math.min(1, Math.max(0, y / docH)));

      const marker = y + window.innerHeight * 0.34;
      let current = TOP_NAV_SECTIONS[0].id;
      for (const item of TOP_NAV_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= marker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // Keyboard ergonomics per Web Interface Guidelines (Ctrl/Cmd+K Search, Escape Drawer)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch?.();
      } else if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, onOpenSearch]);

  const scrollToSection = (e, targetSelector, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    if (id) setActiveSection(id);
    const el = document.querySelector(targetSelector);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleDrawerLink = (e, item) => {
    setDrawerOpen(false);
    if (item.hash && window.location.pathname === '/') {
      e.preventDefault();
      document.querySelector(item.hash)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item.href);
    }
  };

  const highlightedId = hoveredSection || activeSection;

  return (
    <>
      <header className={`le-topbar ${scrolled ? 'is-scrolled' : ''}`} role="banner">
        <div className="le-topbar-inner">
          <a
            className="le-topbar-brand"
            href="#top"
            onClick={(e) => scrollToSection(e, '#top', 'about')}
            aria-label="Lotus Tubes — Back to top"
          >
            <img src="/F.Assets/images/brand/final-logo.png" alt="Lotus Tubes" />
            <span className="le-topbar-meta le-mono">SS 304 · 316L</span>
          </a>

          {/* Center Nav with Motion-Primitives shared layoutId sliding pill */}
          <nav
            className="le-topbar-nav"
            aria-label="Primary sections"
            onMouseLeave={() => setHoveredSection(null)}
          >
            {TOP_NAV_SECTIONS.map((item) => {
              const isHighlighted = highlightedId === item.id;
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`le-topbar-link ${isCurrent ? 'is-active' : ''}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  onMouseEnter={() => setHoveredSection(item.id)}
                  onFocus={() => setHoveredSection(item.id)}
                  onBlur={() => setHoveredSection(null)}
                  onClick={(e) => scrollToSection(e, item.href, item.id)}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={`le-topbar-pill-${pillId}`}
                      className="le-topbar-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="le-topbar-link-label">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Cluster: Search (⌘K), Request RFQ CTA, Index Drawer */}
          <div className="le-topbar-actions">
            <button
              type="button"
              className="le-menu-pill le-search-trigger"
              onClick={onOpenSearch}
              aria-label="Search stainless steel products (Ctrl+K)"
            >
              <Search size={13} aria-hidden="true" />
              <span className="le-hide-sm">Search</span>
              <kbd className="le-kbd" aria-hidden="true">⌘K</kbd>
            </button>

            <button
              type="button"
              className="le-menu-pill primary"
              onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Sanitary Stainless Steel RFQ')}
            >
              <span>RFQ</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="le-menu-pill"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open full site navigation index"
              aria-expanded={drawerOpen}
            >
              <Menu size={14} aria-hidden="true" />
              <span className="le-hide-xs">Index</span>
            </button>
          </div>
        </div>

        <div
          className="le-topbar-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(17, 17, 17, 0.55)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={reducedMotion ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                width: 'min(420px, 100vw)',
                height: '100%',
                background: '#111111',
                color: '#ffffff',
                padding: '28px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
              }}
              aria-label="Full site index"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                  <span className="le-mono" style={{ fontSize: '11px', letterSpacing: '0.12em', color: '#2f63ff' }}>
                    LOTUS TUBES · INDEX
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation index"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'transparent',
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <nav aria-label="Site sections">
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {DRAWER_LINKS.map((item, idx) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => handleDrawerLink(e, item)}
                          style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            justifyContent: 'space-between',
                            padding: '10px 4px',
                            borderBottom: '1px solid rgba(255,255,255,0.1)',
                            fontFamily: '"Archivo", sans-serif',
                            fontSize: '17px',
                            fontWeight: 500,
                            color: '#ffffff',
                            textDecoration: 'none',
                          }}
                        >
                          <span>{item.label}</span>
                          <span className="le-mono" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
                <div className="le-mono" style={{ fontSize: '10.5px', color: '#2f63ff', marginBottom: '6px' }}>
                  MUMBAI SUPPLY HUB
                </div>
                <div>{CONFIG.officeAddress}</div>
                <div style={{ marginTop: '8px', color: '#ffffff' }}>
                  <a href={`tel:${CONFIG.primaryPhoneRaw}`} style={{ color: '#fff', textDecoration: 'underline' }}>
                    {CONFIG.primaryPhone}
                  </a>{' '}
                  ·{' '}
                  <a href={`mailto:${CONFIG.primaryEmail}`} style={{ color: '#fff', textDecoration: 'underline' }}>
                    {CONFIG.primaryEmail}
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EditorialNav;
