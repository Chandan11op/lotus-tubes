import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, Search, X, ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react';
import { CONFIG, INDUSTRIES, PRODUCTS } from '../../data/siteData';
import { CATEGORIES_MANIFEST } from '../../data/categoriesManifest';
import { LOTUS_CATALOG, resolveDesign2Img } from '../../data/design2Catalog';
import { useAuth } from '../../context/AuthContext';

const TOP_NAV_SECTIONS = [
  { id: 'about', label: 'About', href: '#about', route: '/' },
  { id: 'services', label: 'Disciplines', href: '#services', route: '/' },
  { id: 'products', label: 'Products', href: '#catalogue', route: '/products', dropdown: 'products' },
  { id: 'industries', label: 'Industries', href: '#industries', route: '/industries', dropdown: 'industries' },
  { id: 'news-social', label: 'News & Social', href: '#news-social', route: '/news' },
  { id: 'contact', label: 'Contact Us', href: '#contact', route: '/' },
];

const DRAWER_LINKS = [
  { label: 'Overview Showcase', href: '/', hash: '#top' },
  { label: 'Full Product Catalogue', href: '/products' },
  { label: 'Sanitary Pipes & Tubes', href: '/category/sanitary-tubes' },
  { label: 'Sanitary Fittings & Bends', href: '/category/sanitary-fittings' },
  { label: 'Tri-Clamp & Hose Fittings', href: '/category/sanitary-hose-fittings' },
  { label: 'Sanitary Process Valves', href: '/category/sanitary-valves' },
  { label: 'Process Industries', href: '/industries' },
  { label: 'News & Social Activity', href: '/news' },
  { label: 'Leadership & Team', href: '/team/chirag-shah' },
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

  // Mega Dropdowns (Products & Industries)
  const [openDropdown, setOpenDropdown] = useState(null); // 'products' | 'industries' | null
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  const [hoveredIndustryId, setHoveredIndustryId] = useState(null);
  const dropdownTimerRef = useRef(null);

  // Expandable Inline Navbar Search
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);

  const reducedMotion = useReducedMotion();
  const pillId = useId();

  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isHomePage = currentPath === '/' || currentPath === '' || currentPath === '/index.html';

  // Track active scroll section + overall page scroll progress hairline
  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY || 0;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 24);
      setScrollProgress(Math.min(1, Math.max(0, y / docH)));

      if (isHomePage) {
        const marker = y + window.innerHeight * 0.34;
        let current = TOP_NAV_SECTIONS[0].id;
        for (const item of TOP_NAV_SECTIONS) {
          const targetId = item.href.replace('#', '');
          const el = document.getElementById(targetId);
          if (el && el.offsetTop <= marker) {
            current = item.id;
          }
        }
        setActiveSection(current);
      } else if (currentPath.startsWith('/products') || currentPath.startsWith('/category') || currentPath.startsWith('/product')) {
        setActiveSection('products');
      } else if (currentPath.startsWith('/industr')) {
        setActiveSection('industries');
      } else if (currentPath.startsWith('/news')) {
        setActiveSection('news-social');
      } else if (currentPath.startsWith('/about') || currentPath.startsWith('/team')) {
        setActiveSection('about');
      } else if (currentPath.startsWith('/contact')) {
        setActiveSection('contact');
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [isHomePage, currentPath]);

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

  // Keyboard ergonomics
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        if (drawerOpen) setDrawerOpen(false);
        if (openDropdown) setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, searchOpen, openDropdown]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return LOTUS_CATALOG.filter((item) => {
      const hay = `${item.title} ${item.cat} ${item.std} ${item.finish} ${item.sizes} ${item.desc}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [searchQuery]);

  const activeCategory = useMemo(() => {
    const targetId = hoveredCategoryId || CATEGORIES_MANIFEST[0]?.id;
    return CATEGORIES_MANIFEST.find((c) => c.id === targetId) || null;
  }, [hoveredCategoryId]);

  const activeIndustry = useMemo(() => {
    const targetId = hoveredIndustryId || INDUSTRIES[0]?.id;
    return INDUSTRIES.find((ind) => ind.id === targetId) || null;
  }, [hoveredIndustryId]);

  const activeIndustryProducts = useMemo(() => {
    if (!activeIndustry) return [];
    const ids = activeIndustry.products || [];
    const byId = ids
      .map((id) => PRODUCTS.find((p) => p.id === id || p.slug === id))
      .filter(Boolean);
    const byTag = PRODUCTS.filter(
      (p) =>
        !byId.some((b) => b.id === p.id) &&
        ((p.industries || []).some((i) => i.toLowerCase().includes(activeIndustry.id)) ||
          (p.category || '').toLowerCase().includes('valve') ||
          (p.category || '').toLowerCase().includes('pipe'))
    );
    return [...byId, ...byTag].slice(0, 7);
  }, [activeIndustry]);

  const navigateTarget = (url) => {
    setSearchOpen(false);
    setSearchQuery('');
    setOpenDropdown(null);
    setDrawerOpen(false);
    if (onNavigate) {
      onNavigate(url);
    } else if (window.history && window.history.pushState) {
      window.history.pushState({}, '', url);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else {
      window.location.href = url;
    }
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setDrawerOpen(false);
    setOpenDropdown(null);
    setActiveSection(item.id);

    if (isHomePage && item.href.startsWith('#')) {
      const el = document.querySelector(item.href);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }
    }

    if (item.route && item.route !== '/') {
      navigateTarget(item.route);
    } else {
      navigateTarget('/');
      setTimeout(() => {
        const el = document.querySelector(item.href);
        if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }, 240);
    }
  };

  const handleDrawerLink = (e, item) => {
    setDrawerOpen(false);
    if (item.hash && isHomePage) {
      e.preventDefault();
      document.querySelector(item.hash)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item.href);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    const targetUrl = q ? `/products?search=${encodeURIComponent(q)}` : '/products';
    navigateTarget(targetUrl);
  };

  const openMegaDropdown = (type) => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setOpenDropdown(type);
    if (type === 'products' && !hoveredCategoryId) {
      setHoveredCategoryId(CATEGORIES_MANIFEST[0]?.id || null);
    }
    if (type === 'industries' && !hoveredIndustryId) {
      setHoveredIndustryId(INDUSTRIES[0]?.id || null);
    }
  };

  const scheduleCloseMegaDropdown = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    dropdownTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 170);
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
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (isHomePage) {
                window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
              } else {
                navigateTarget('/');
              }
            }}
            aria-label="Lotus Tubes — Back to top"
          >
            <img src="/F.Assets/images/brand/final-logo.png" alt="Lotus Tubes" />
          </a>

          {/* Center Nav with Motion-Primitives sliding pill + Mega Dropdowns */}
          <nav
            className="le-topbar-nav"
            aria-label="Primary sections"
            onMouseLeave={() => {
              setHoveredSection(null);
              scheduleCloseMegaDropdown();
            }}
          >
            {TOP_NAV_SECTIONS.map((item) => {
              const isHighlighted = highlightedId === item.id;
              const isCurrent = activeSection === item.id;
              const hasDropdown = Boolean(item.dropdown);
              const isDropdownOpen = openDropdown === item.dropdown;

              return (
                <div
                  key={item.id}
                  className="le-nav-item-wrap"
                  onMouseEnter={() => {
                    setHoveredSection(item.id);
                    if (hasDropdown) {
                      openMegaDropdown(item.dropdown);
                    } else {
                      setOpenDropdown(null);
                    }
                  }}
                  onMouseLeave={() => {
                    if (hasDropdown) scheduleCloseMegaDropdown();
                  }}
                >
                  <a
                    href={item.route !== '/' ? item.route : item.href}
                    className={`le-topbar-link ${isCurrent ? 'is-active' : ''} ${isDropdownOpen ? 'is-dd-open' : ''}`}
                    aria-current={isCurrent ? 'location' : undefined}
                    aria-haspopup={hasDropdown ? 'true' : undefined}
                    aria-expanded={hasDropdown ? isDropdownOpen : undefined}
                    onFocus={() => setHoveredSection(item.id)}
                    onBlur={() => setHoveredSection(null)}
                    onClick={(e) => handleNavClick(e, item)}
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
                    <span className="le-topbar-link-label">
                      {item.label}
                      {hasDropdown && (
                        <ChevronDown
                          size={12}
                          className={`le-nav-chev ${isDropdownOpen ? 'is-rotated' : ''}`}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </a>

                  {/* PRODUCTS MEGA DROPDOWN (Editorial Theme) */}
                  <AnimatePresence>
                    {item.dropdown === 'products' && isDropdownOpen && (
                      <motion.div
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="le-mega-dd"
                        role="region"
                        aria-label="Product Catalogue Categories"
                        onMouseEnter={() => openMegaDropdown('products')}
                        onMouseLeave={scheduleCloseMegaDropdown}
                      >
                        <div className="le-mega-dd-head">
                          <span className="le-mono le-mega-dd-kicker">
                            <span className="le-mega-dot" />
                            11 PRODUCT CATEGORIES
                          </span>
                          <a
                            href="/products"
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTarget('/products');
                            }}
                            className="le-mega-dd-all le-mono"
                          >
                            Full Catalogue <ArrowUpRight size={12} />
                          </a>
                        </div>

                        <div className="le-mega-dd-body">
                          <div className="le-mega-dd-left">
                            {CATEGORIES_MANIFEST.map((cat, idx) => {
                              const isSel = activeCategory?.id === cat.id;
                              return (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onMouseEnter={() => setHoveredCategoryId(cat.id)}
                                  onClick={() => navigateTarget(`/category/${cat.id}`)}
                                  className={`le-mega-cat-btn ${isSel ? 'is-selected' : ''}`}
                                >
                                  <span className="le-mega-cat-left">
                                    <span className="le-mega-idx le-mono">{String(idx + 1).padStart(2, '0')}</span>
                                    <span className="le-mega-cat-title">{cat.title}</span>
                                  </span>
                                  <ChevronRight size={13} className="le-mega-arrow" />
                                </button>
                              );
                            })}
                          </div>

                          {activeCategory && (
                            <div className="le-mega-dd-right">
                              <div className="le-mega-right-head">
                                <div>
                                  <span className="le-mono le-mega-badge">{activeCategory.countBadge}</span>
                                  <h4>{activeCategory.title}</h4>
                                </div>
                                <a
                                  href={activeCategory.viewAllLink}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTarget(activeCategory.viewAllLink);
                                  }}
                                  className="le-mega-view-all le-mono"
                                >
                                  View All →
                                </a>
                              </div>

                              <div className="le-mega-prod-list">
                                {activeCategory.products.map((prod, pIdx) => (
                                  <a
                                    key={pIdx}
                                    href={prod.link}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigateTarget(prod.link);
                                    }}
                                    className="le-mega-prod-item"
                                  >
                                    <div className="le-mega-prod-thumb">
                                      <img src={prod.image} alt={prod.name} loading="lazy" />
                                    </div>
                                    <div className="le-mega-prod-info">
                                      <div className="le-mega-prod-name">{prod.name}</div>
                                      <div className="le-mega-prod-spec">{prod.spec}</div>
                                    </div>
                                    <ArrowUpRight size={13} className="le-mega-prod-go" />
                                  </a>
                                ))}
                              </div>

                              <div className="le-mega-right-foot le-mono">
                                <span>SS 304 &amp; SS 316L · EN 10204 3.1 MTC</span>
                                <a
                                  href="/products"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTarget('/products');
                                  }}
                                >
                                  Browse All 40+ →
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* INDUSTRIES MEGA DROPDOWN (Editorial Theme) */}
                  <AnimatePresence>
                    {item.dropdown === 'industries' && isDropdownOpen && (
                      <motion.div
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="le-mega-dd"
                        role="region"
                        aria-label="Process Industries"
                        onMouseEnter={() => openMegaDropdown('industries')}
                        onMouseLeave={scheduleCloseMegaDropdown}
                      >
                        <div className="le-mega-dd-head">
                          <span className="le-mono le-mega-dd-kicker">
                            <span className="le-mega-dot" />
                            {INDUSTRIES.length} PROCESS INDUSTRIES
                          </span>
                          <a
                            href="/industries"
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTarget('/industries');
                            }}
                            className="le-mega-dd-all le-mono"
                          >
                            All Industries <ArrowUpRight size={12} />
                          </a>
                        </div>

                        <div className="le-mega-dd-body">
                          <div className="le-mega-dd-left">
                            {INDUSTRIES.map((ind, idx) => {
                              const isSel = activeIndustry?.id === ind.id;
                              return (
                                <button
                                  key={ind.id}
                                  type="button"
                                  onMouseEnter={() => setHoveredIndustryId(ind.id)}
                                  onClick={() => navigateTarget(`/industry/${ind.slug}`)}
                                  className={`le-mega-cat-btn ${isSel ? 'is-selected' : ''}`}
                                >
                                  <span className="le-mega-cat-left">
                                    <span className="le-mega-idx le-mono">{String(idx + 1).padStart(2, '0')}</span>
                                    <span className="le-mega-cat-title">{ind.name}</span>
                                  </span>
                                  <ChevronRight size={13} className="le-mega-arrow" />
                                </button>
                              );
                            })}
                          </div>

                          {activeIndustry && (
                            <div className="le-mega-dd-right">
                              <div className="le-mega-right-head">
                                <div>
                                  <span className="le-mono le-mega-badge">
                                    {activeIndustryProducts.length} MATCHING COMPONENTS
                                  </span>
                                  <h4>{activeIndustry.name}</h4>
                                </div>
                                <a
                                  href={`/industry/${activeIndustry.slug}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTarget(`/industry/${activeIndustry.slug}`);
                                  }}
                                  className="le-mega-view-all le-mono"
                                >
                                  Industry Page →
                                </a>
                              </div>

                              <div className="le-mega-prod-list">
                                {activeIndustryProducts.map((prod) => (
                                  <a
                                    key={prod.id}
                                    href={`/product/${prod.slug}`}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigateTarget(`/product/${prod.slug}`);
                                    }}
                                    className="le-mega-prod-item"
                                  >
                                    <div className="le-mega-prod-thumb">
                                      <img src={prod.image} alt={prod.name} loading="lazy" />
                                    </div>
                                    <div className="le-mega-prod-info">
                                      <div className="le-mega-prod-name">{prod.name}</div>
                                      <div className="le-mega-prod-spec">{prod.standard || prod.material}</div>
                                    </div>
                                    <ArrowUpRight size={13} className="le-mega-prod-go" />
                                  </a>
                                ))}
                              </div>

                              <div className="le-mega-right-foot le-mono">
                                <span>ASME BPE · ASTM A270 · 3-A Standards</span>
                                <a
                                  href={`/industry/${activeIndustry.slug}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTarget(`/industry/${activeIndustry.slug}`);
                                  }}
                                >
                                  View Industry Details →
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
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

            {/* Mobile-only navigation drawer toggle */}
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
