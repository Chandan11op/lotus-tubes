import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, Search, X, ArrowUpRight } from 'lucide-react';
import { CONFIG } from '../../data/siteData';
import { LOTUS_CATALOG, resolveDesign2Img } from '../../data/design2Catalog';
import { useAuth } from '../../context/AuthContext';

const TOP_NAV_SECTIONS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Disciplines', href: '#services' },
  { id: 'group', label: 'Group', href: '#group' },
  { id: 'catalogue', label: 'Products', href: '#catalogue' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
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
  { label: 'Contact Us', href: '/contact' },
];

export const EditorialNav = ({ onOpenEnquiry, onNavigate }) => {
  const { user, isAuthenticated, isStaff } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [hoveredSection, setHoveredSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Expandable Inline Navbar Search
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);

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
      window.removeEventListener('resize', updateScroll, { passive: true });
    };
  }, []);

  // Focus input when inline search bar expands
  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [searchOpen]);

  // Close search on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard ergonomics (Ctrl/Cmd+K expands navbar search, Escape closes search/drawer)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        if (drawerOpen) setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, searchOpen]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return LOTUS_CATALOG.filter((item) => {
      const hay = `${item.title} ${item.cat} ${item.std} ${item.finish} ${item.sizes} ${item.desc}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [searchQuery]);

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

  const navigateTarget = (url) => {
    setSearchOpen(false);
    setSearchQuery('');
    if (onNavigate) {
      onNavigate(url);
    } else if (window.history && window.history.pushState) {
      window.history.pushState({}, '', url);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else {
      window.location.href = url;
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    const targetUrl = q ? `/products?search=${encodeURIComponent(q)}` : '/products';
    navigateTarget(targetUrl);
  };

  const profileHref = isAuthenticated
    ? isStaff
      ? '#crm/dashboard'
      : '#account'
    : '#login';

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

          {/* Right Action Cluster: Expandable Search Bar, Request RFQ CTA, User Profile Icon */}
          <div className="le-topbar-actions">
            <div className={`le-nav-search-wrap ${searchOpen ? 'is-expanded' : ''}`} ref={searchWrapRef}>
              {!searchOpen ? (
                <button
                  type="button"
                  className="le-menu-pill le-search-trigger"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search stainless steel products"
                >
                  <Search size={14} aria-hidden="true" />
                  <span className="le-hide-sm">Search</span>
                </button>
              ) : (
                <form className="le-nav-search-form" onSubmit={handleSearchSubmit} role="search">
                  <Search size={14} className="le-nav-search-icon" aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SS 316L, pipes, valves..."
                    className="le-nav-search-input"
                    aria-label="Search stainless steel products"
                  />
                  <button
                    type="button"
                    className="le-nav-search-close"
                    onClick={() => {
                      if (searchQuery) {
                        setSearchQuery('');
                        searchInputRef.current?.focus();
                      } else {
                        setSearchOpen(false);
                      }
                    }}
                    aria-label={searchQuery ? 'Clear search text' : 'Close search bar'}
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </form>
              )}

              {/* Live Dropdown Results below expanded search bar */}
              <AnimatePresence>
                {searchOpen && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="le-nav-search-dropdown"
                    role="listbox"
                    aria-label="Matching sanitary products"
                  >
                    <div className="le-nav-search-dd-head le-mono">
                      <span>Matching Products ({searchMatches.length})</span>
                      <span>Enter ↵</span>
                    </div>

                    {searchMatches.length > 0 ? (
                      <div className="le-nav-search-dd-list">
                        {searchMatches.map((item) => {
                          const imgSrc = item.images?.length
                            ? resolveDesign2Img(item.images[0])
                            : '/F.Assets/images/brand/final-logo.png';
                          return (
                            <a
                              key={item.id}
                              href={`/product/${item.id}`}
                              className="le-nav-search-dd-item"
                              onClick={(e) => {
                                e.preventDefault();
                                navigateTarget(`/product/${item.id}`);
                              }}
                            >
                              <img src={imgSrc} alt={item.title} className="le-nav-search-dd-thumb" loading="lazy" />
                              <div className="le-nav-search-dd-meta">
                                <div className="le-nav-search-dd-title">{item.title}</div>
                                <div className="le-nav-search-dd-sub le-mono">
                                  {item.std} · {item.sizes}
                                </div>
                              </div>
                              <ArrowUpRight size={14} className="le-nav-search-dd-arrow" aria-hidden="true" />
                            </a>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="le-nav-search-dd-empty">
                        No exact matches for "{searchQuery}". Try SS 316L, Tri-Clamp, Elbow, or Valve.
                      </div>
                    )}

                    <a
                      href={`/products?search=${encodeURIComponent(searchQuery.trim())}`}
                      className="le-nav-search-dd-footer le-mono"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTarget(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
                      }}
                    >
                      <span>View all in Products Catalogue</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="le-menu-pill primary"
              onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Sanitary Stainless Steel RFQ')}
            >
              <span>RFQ</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>

            <a
              href={profileHref}
              id="nav-user-profile-btn"
              className={`le-profile-pill ${isAuthenticated ? 'is-authenticated' : ''}`}
              title={isAuthenticated ? `Account: ${user?.name || 'Signed In'}` : 'Sign In / Create Account'}
              aria-label={isAuthenticated ? `User Account (${user?.name || 'Signed In'})` : 'Sign In or Create Account'}
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = profileHref.replace(/^#/, '');
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {isAuthenticated && <span className="le-profile-dot" aria-hidden="true" />}
            </a>

            {/* Mobile-only navigation drawer toggle (hidden on desktop >= 1081px) */}
            <button
              type="button"
              className="le-menu-pill le-mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <Menu size={15} aria-hidden="true" />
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
              aria-label="Mobile site navigation"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                  <span className="le-mono" style={{ fontSize: '11px', letterSpacing: '0.12em', color: '#2f63ff' }}>
                    LOTUS TUBES · NAVIGATION
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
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
