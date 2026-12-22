import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { CATEGORIES_MANIFEST } from '../../data/categoriesManifest';
<<<<<<< HEAD
import { PRODUCTS, INDUSTRIES } from '../../data/siteData';
=======
import { INDUSTRIES, PRODUCTS } from '../../data/siteData';
import { LOTUS_CATALOG, getIndustriesForProduct, toSiteProduct } from '../../data/design2Catalog';
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07

export const Navbar = ({ onToggleMobile }) => {
  const { t, currentLang, localizePath } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  // Industries Dropdown State (Cascading Flyout just like Products)
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [hoveredIndustrySlug, setHoveredIndustrySlug] = useState(null);
  const industriesTimeoutRef = useRef(null);

  // Products Mega Dropdown State
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  const productsTimeoutRef = useRef(null);

  // Industries Mega Dropdown State
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [hoveredIndustryId, setHoveredIndustryId] = useState(INDUSTRIES[0]?.id || 'pharmaceutical');
  const industriesTimeoutRef = useRef(null);

  // Direct Inline Search Bar State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterGrade, setFilterGrade] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const searchContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search/filter dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsSearchFocused(false);
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products for inline live search
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && filterGrade === 'all' && filterCategory === 'all') return [];
    return PRODUCTS.filter((p) => {
      const name = (p.name || '').toLowerCase();
      const cat = (p.category || '').toLowerCase();
      const std = (p.standard || '').toLowerCase();
      const mat = (p.material || '').toLowerCase();
      const desc = (p.shortDescription || '').toLowerCase();
      const matchesQ = !q || name.includes(q) || cat.includes(q) || std.includes(q) || mat.includes(q) || desc.includes(q);
      const matchesGrade = filterGrade === 'all' || mat.includes(filterGrade.toLowerCase());
      const matchesCat = filterCategory === 'all' || p.categorySlug === filterCategory || cat.includes(filterCategory.toLowerCase());
      return matchesQ && matchesGrade && matchesCat;
    }).slice(0, 6);
  }, [searchQuery, filterGrade, filterCategory]);

  const navigateToUrl = (url) => {
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', url);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else {
      window.location.href = url;
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    const params = new URLSearchParams();
    if (q) params.set('search', q);
    if (filterGrade !== 'all') params.set('grade', filterGrade);
    if (filterCategory !== 'all') params.set('category', filterCategory);
    setIsSearchFocused(false);
    setIsFilterOpen(false);
    const qs = params.toString();
    const targetUrl = localizePath(qs ? `/products?${qs}` : '/products', currentLang);
    navigateToUrl(targetUrl);
  };

  const handleIndustriesHoverOpen = () => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    setIsIndustriesOpen(true);
  };

  const handleIndustriesHoverClose = () => {
    industriesTimeoutRef.current = setTimeout(() => {
      setIsIndustriesOpen(false);
      setHoveredIndustrySlug(null);
    }, 150);
  };

  const activeIndustry = hoveredIndustrySlug
    ? INDUSTRIES.find((ind) => (ind.slug || ind.id) === hoveredIndustrySlug)
    : null;

  const activeIndustryProducts = useMemo(() => {
    if (!hoveredIndustrySlug) return [];
    const slugLower = hoveredIndustrySlug.toLowerCase();
    const d2Matches = LOTUS_CATALOG.filter((item) =>
      getIndustriesForProduct(item).some((s) => slugLower.includes(s) || s.includes(slugLower))
    ).map(toSiteProduct);
    if (d2Matches.length > 0) return d2Matches.slice(0, 12);
    return PRODUCTS.slice(0, 8);
  }, [hoveredIndustrySlug]);

  const handleProductHoverOpen = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    setIsIndustriesOpen(false);
    setIsProductsOpen(true);
  };

  const handleProductHoverClose = () => {
    productsTimeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false);
      setHoveredCategoryId(null);
    }, 150);
  };

  const handleIndustryHoverOpen = () => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    setIsProductsOpen(false);
    setIsIndustriesOpen(true);
  };

  const handleIndustryHoverClose = () => {
    industriesTimeoutRef.current = setTimeout(() => {
      setIsIndustriesOpen(false);
    }, 150);
  };

  const activeIndustry = INDUSTRIES.find((ind) => ind.id === hoveredIndustryId) || INDUSTRIES[0];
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
    return [...byId, ...byTag].slice(0, 8);
  }, [activeIndustry]);

  const activeCategory = hoveredCategoryId
    ? CATEGORIES_MANIFEST.find((cat) => cat.id === hoveredCategoryId)
    : null;

  return (
    <header
      className={`sticky top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-md shadow-md border-b border-slate-200/80 py-2.5'
          : 'bg-white border-b border-slate-100 py-3.5'
      }`}
      id="site-header"
    >
<<<<<<< HEAD
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between gap-4">
        {/* 1. Brand Logo (Top Left — Increased Size) */}
=======
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-3">
        {/* 1. Brand Logo (Left) */}
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
        <a
          href={localizePath('/', currentLang)}
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
          aria-label="Lotus Tubes - Return to Home"
        >
          <div className="flex items-center">
            <img
              src="/F.Assets/images/brand/final-logo.png"
              alt="Lotus Tubes - Stainless Steel Sanitary Pipes, Fittings & Valves"
<<<<<<< HEAD
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              width="250"
              height="64"
=======
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
            />
          </div>
          <span className="sr-only">Lotus Tubes</span>
        </a>

<<<<<<< HEAD
        {/* Scoped Center-Pop-Out & Glide-To-Position Keyframes for Navbar */}
        <style>{`
          @keyframes lotusNavPopGlide {
            0% {
              opacity: 0;
              transform: translateX(var(--nav-from-x, 0px)) scale(0.65);
            }
            35% {
              opacity: 1;
              transform: translateX(var(--nav-from-x, 0px)) scale(1.06);
            }
            100% {
              opacity: 1;
              transform: none;
            }
          }
          .lotus-nav-item {
            opacity: 0;
            animation: lotusNavPopGlide 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          @media (prefers-reduced-motion: reduce) {
            .lotus-nav-item {
              opacity: 1;
              animation: none;
              transform: none;
            }
          }
        `}</style>

        {/* 2. Desktop Navigation (Center): Home, Industries, Products, About Us, News & Social, Contact Us */}
        <nav
          className="hidden xl:flex items-center justify-center flex-1 mx-2 gap-0.5 text-[13px] font-semibold tracking-normal text-slate-700"
=======
        {/* 2. Desktop Navigation (Center): [Home, Industries, Products, About Us, News and Social Activities, Contact Us] */}
        <nav
          className="hidden xl:flex items-center justify-center flex-1 mx-2 gap-0.5 text-[13.5px] font-semibold tracking-normal text-[#001B5E] whitespace-nowrap"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
          aria-label="Primary Navigation"
        >
          {/* 1st: Home pops in center -> moves to left next to logo */}
          <a
            href={localizePath('/', currentLang)}
<<<<<<< HEAD
            style={{ '--nav-from-x': '230px', animationDelay: '0.05s' }}
            className="lotus-nav-item px-3 py-1.5 rounded-lg text-slate-800 hover:text-[#E93984] hover:bg-slate-50 transition-colors whitespace-nowrap"
=======
            className="px-2.5 py-1.5 rounded-lg text-[#001B5E] hover:text-[#D1005E] hover:bg-[#F3F7FF] transition-colors whitespace-nowrap"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
          >
            {t('nav_home', 'Home')}
          </a>

<<<<<<< HEAD
          {/* 3rd: Industries pops in center -> moves next to Home (with Cascading Mega Dropdown) */}
=======
          {/* Industries (Cascading Flyout Between Home and Products) */}
          <div
            className="relative"
            onMouseEnter={handleIndustriesHoverOpen}
            onMouseLeave={handleIndustriesHoverClose}
          >
            <a
              href={localizePath('/industries', currentLang)}
              onClick={(e) => {
                if (window.innerWidth >= 1280) {
                  e.preventDefault();
                  setIsIndustriesOpen((prev) => !prev);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                isIndustriesOpen
                  ? 'text-[#D1005E] bg-[#FCE7F3]/70 font-bold'
                  : 'text-[#001B5E] hover:text-[#D1005E] hover:bg-[#F3F7FF]'
              }`}
              aria-haspopup="true"
              aria-expanded={isIndustriesOpen}
            >
              <span>{t('nav_industries', 'Industries')}</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isIndustriesOpen ? 'rotate-180 text-[#D1005E]' : 'text-slate-400'
                }`}
                viewBox="0 0 10 6"
                fill="none"
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {isIndustriesOpen && (
              <div
                className={`absolute top-full left-0 pt-2 transition-all duration-200 z-50 animate-fadeIn ${
                  hoveredIndustrySlug ? 'w-[680px]' : 'w-[300px]'
                } max-w-[95vw]`}
                role="region"
                aria-label="Industries We Serve"
              >
                <div className="bg-white border border-slate-200/90 rounded-2xl shadow-2xl overflow-hidden font-sans border-t-2 border-t-[#D1005E]">
                  <div className="px-4 py-2.5 bg-[#001B5E] text-white flex items-center justify-between text-xs">
                    <span className="font-bold tracking-wider uppercase text-[11px] text-slate-200 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#D1005E]" />
                      {INDUSTRIES.length} Process Industries
                    </span>
                    <a
                      href={localizePath('/industries', currentLang)}
                      onClick={() => {
                        setIsIndustriesOpen(false);
                        setHoveredIndustrySlug(null);
                      }}
                      className="text-[#FF75B5] hover:text-white font-semibold text-[11px] flex items-center gap-1 transition-colors"
                    >
                      <span>All Industries</span>
                      <span>→</span>
                    </a>
                  </div>

                  <div className="flex min-h-[340px] max-h-[440px]">
                    {/* Left: Industries List */}
                    <div
                      className={`${
                        hoveredIndustrySlug ? 'w-[270px] border-r border-slate-200/80' : 'w-full'
                      } bg-[#F7FAFF] p-2 space-y-0.5 overflow-y-auto shrink-0 transition-all`}
                    >
                      {INDUSTRIES.map((ind, idx) => {
                        const slug = ind.slug || ind.id;
                        const isSelected = slug === hoveredIndustrySlug;
                        return (
                          <button
                            key={slug || idx}
                            type="button"
                            onMouseEnter={() => setHoveredIndustrySlug(slug)}
                            onClick={() => {
                              const targetLink = localizePath(`/industries/${slug}`, currentLang);
                              setIsIndustriesOpen(false);
                              setHoveredIndustrySlug(null);
                              if (window.history && window.history.pushState) {
                                window.history.pushState({}, '', targetLink);
                                window.dispatchEvent(new PopStateEvent('popstate'));
                              } else {
                                window.location.href = targetLink;
                              }
                            }}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between cursor-pointer group ${
                              isSelected
                                ? 'bg-white text-[#D1005E] font-bold shadow-sm border border-pink-200/80'
                                : 'text-[#001B5E] hover:bg-white/80 hover:text-[#D1005E] font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span
                                className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono shrink-0 ${
                                  isSelected
                                    ? 'bg-[#D1005E] text-white font-bold'
                                    : 'bg-[#E9F0FF] text-[#001B5E] group-hover:bg-[#D1005E] group-hover:text-white'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <span className="truncate">{ind.name || ind.title}</span>
                            </span>
                            <span className="text-[11px] font-mono text-slate-400 group-hover:text-[#D1005E]">
                              ›
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Right: Products Used in Hovered Industry */}
                    {hoveredIndustrySlug && activeIndustry && (
                      <div className="flex-1 p-4 bg-white flex flex-col justify-between overflow-y-auto animate-fadeIn">
                        <div>
                          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                            <div>
                              <span className="text-[10px] uppercase font-mono font-bold text-[#D1005E]">
                                {activeIndustryProducts.length} MATCHING COMPONENTS
                              </span>
                              <h3 className="text-sm font-extrabold text-[#001B5E] leading-tight">
                                {activeIndustry.name || activeIndustry.title}
                              </h3>
                            </div>
                            <a
                              href={localizePath(`/industries/${hoveredIndustrySlug}`, currentLang)}
                              onClick={() => {
                                setIsIndustriesOpen(false);
                                setHoveredIndustrySlug(null);
                              }}
                              className="text-[11px] font-semibold text-[#001B5E] hover:text-[#D1005E] transition-colors"
                            >
                              Industry Page →
                            </a>
                          </div>

                          <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                            {activeIndustryProducts.map((prod) => (
                              <a
                                key={prod.id}
                                href={localizePath(`/product/${prod.slug}`, currentLang)}
                                onClick={() => {
                                  setIsIndustriesOpen(false);
                                  setHoveredIndustrySlug(null);
                                }}
                                className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-[#F7FAFF] border border-transparent hover:border-slate-200 transition-all group cursor-pointer"
                              >
                                <div className="w-10 h-10 rounded-md bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    className="w-full h-full object-contain"
                                    loading="lazy"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <h4 className="text-xs font-semibold text-slate-800 group-hover:text-[#D1005E] truncate transition-colors leading-tight">
                                    {prod.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 truncate mt-0.5 font-normal">
                                    {prod.standard} • {prod.sizeRange}
                                  </p>
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                          <span>SS 304 &amp; SS 316L • EN 10204 3.1</span>
                          <a
                            href={localizePath(`/industries/${hoveredIndustrySlug}`, currentLang)}
                            onClick={() => {
                              setIsIndustriesOpen(false);
                              setHoveredIndustrySlug(null);
                            }}
                            className="text-[#D1005E] font-bold hover:underline"
                          >
                            View Industry Details →
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Products (Interactive Cascading Flyout Menu: Categories on Left, Products on Right) */}
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
          <div
            style={{ '--nav-from-x': '155px', animationDelay: '0.55s' }}
            className="lotus-nav-item relative z-50"
            onMouseEnter={handleIndustryHoverOpen}
            onMouseLeave={handleIndustryHoverClose}
          >
            <a
              href={localizePath('/industries', currentLang)}
              className={`px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                isIndustriesOpen
                  ? 'text-[#E93984] bg-pink-50/70 font-bold'
                  : 'text-slate-800 hover:text-[#E93984] hover:bg-slate-50'
              }`}
              aria-haspopup="true"
              aria-expanded={isIndustriesOpen}
            >
              <span>{t('nav_industries', 'Industries')}</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isIndustriesOpen ? 'rotate-180 text-[#E93984]' : 'text-slate-400'
                }`}
                viewBox="0 0 10 6"
                fill="none"
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {isIndustriesOpen && (
              <div
                className="absolute top-full left-0 pt-2 w-[680px] max-w-[95vw] z-50 animate-fadeIn"
                role="region"
                aria-label="8 Process Industries"
              >
                <div className="bg-white border border-slate-200/90 rounded-2xl shadow-2xl overflow-hidden font-sans border-t-2 border-t-[#E93984]">
                  <div className="px-4 py-2.5 bg-[#081D5B] text-white flex items-center justify-between text-xs">
                    <span className="font-bold tracking-wider uppercase text-[11px] text-slate-200 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E93984]" />
                      8 PROCESS INDUSTRIES
                    </span>
                    <a
                      href={localizePath('/industries', currentLang)}
                      onClick={() => setIsIndustriesOpen(false)}
                      className="text-white hover:text-[#FC63A7] font-semibold text-[11px] flex items-center gap-1 transition-colors"
                    >
                      <span>All Industries</span>
                      <span>→</span>
                    </a>
                  </div>

                  <div className="flex min-h-[340px] max-h-[440px]">
                    {/* Left: 8 Process Industries */}
                    <div className="w-[270px] border-r border-slate-200/80 bg-slate-50/90 p-2 space-y-0.5 overflow-y-auto shrink-0">
                      {INDUSTRIES.map((ind, idx) => {
                        const isSelected = ind.id === activeIndustry?.id;
                        return (
                          <button
                            key={ind.id}
                            type="button"
                            onMouseEnter={() => setHoveredIndustryId(ind.id)}
                            onClick={() => {
                              setIsIndustriesOpen(false);
                              navigateToUrl(localizePath(`/industry/${ind.slug}`, currentLang));
                            }}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between cursor-pointer group ${
                              isSelected
                                ? 'bg-white text-[#E93984] font-bold shadow-sm border border-pink-200/80'
                                : 'text-slate-700 hover:bg-white/80 hover:text-slate-900 font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span
                                className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono shrink-0 ${
                                  isSelected
                                    ? 'bg-[#E93984] text-white font-bold'
                                    : 'bg-slate-200 text-slate-600 group-hover:bg-slate-300'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <span className="truncate">{ind.name}</span>
                            </span>
                            <span className={`text-[11px] font-mono ${isSelected ? 'text-[#E93984] font-bold' : 'text-slate-400'}`}>
                              ›
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Right: Matching Components for Selected Industry */}
                    {activeIndustry && (
                      <div className="flex-1 p-4 bg-white flex flex-col justify-between overflow-y-auto">
                        <div>
                          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                            <div>
                              <span className="text-[10px] uppercase font-mono font-bold text-[#E93984]">
                                {activeIndustryProducts.length} MATCHING COMPONENTS
                              </span>
                              <h3 className="text-sm font-extrabold text-[#0C225E] leading-tight">
                                {activeIndustry.name}
                              </h3>
                            </div>
                            <a
                              href={localizePath(`/industry/${activeIndustry.slug}`, currentLang)}
                              onClick={() => setIsIndustriesOpen(false)}
                              className="text-[11px] font-semibold text-[#0C225E] hover:text-[#E93984] transition-colors"
                            >
                              Industry Page →
                            </a>
                          </div>

                          <div className="space-y-1.5 max-h-[290px] overflow-y-auto pr-1">
                            {activeIndustryProducts.map((prod) => (
                              <a
                                key={prod.id}
                                href={localizePath(`/product/${prod.slug}`, currentLang)}
                                onClick={() => setIsIndustriesOpen(false)}
                                className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group cursor-pointer"
                              >
                                <div className="w-10 h-10 rounded-md bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    className="w-full h-full object-contain"
                                    loading="lazy"
                                    width="40"
                                    height="40"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <h4 className="text-xs font-semibold text-slate-800 group-hover:text-[#E93984] truncate transition-colors leading-tight">
                                    {prod.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 truncate mt-0.5 font-normal">
                                    {prod.standard || prod.material}
                                  </p>
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                          <span>SS 304 &amp; SS 316L • EN 10204 3.1</span>
                          <a
                            href={localizePath(`/industry/${activeIndustry.slug}`, currentLang)}
                            onClick={() => setIsIndustriesOpen(false)}
                            className="text-[#E93984] font-bold hover:underline"
                          >
                            View Industry Details →
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5th: Products pops in center -> moves next to Industries */}
          <div
            style={{ '--nav-from-x': '75px', animationDelay: '1.05s' }}
            className="lotus-nav-item relative z-50"
            onMouseEnter={handleProductHoverOpen}
            onMouseLeave={handleProductHoverClose}
          >
            <a
              href={localizePath('/products', currentLang)}
              onClick={(e) => {
                // If user clicks, toggle dropdown
                if (window.innerWidth >= 1280) {
                  e.preventDefault();
                  setIsProductsOpen((prev) => !prev);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                isProductsOpen
                  ? 'text-[#D1005E] bg-[#FCE7F3]/70 font-bold'
                  : 'text-[#001B5E] hover:text-[#D1005E] hover:bg-[#F3F7FF]'
              }`}
              aria-haspopup="true"
              aria-expanded={isProductsOpen}
            >
              <span>{t('nav_products', 'Products')}</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isProductsOpen ? 'rotate-180 text-[#D1005E]' : 'text-slate-400'
                }`}
                viewBox="0 0 10 6"
                fill="none"
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Cascading Flyout Menu — Shows ONLY categories until a category is hovered/clicked */}
            {isProductsOpen && (
              <div
                className={`absolute top-full left-0 pt-2 transition-all duration-200 z-50 animate-fadeIn ${
                  hoveredCategoryId ? 'w-[680px]' : 'w-[300px]'
                } max-w-[95vw]`}
                role="region"
                aria-label="Product Catalogue Categories"
              >
                <div className="bg-white border border-slate-200/90 rounded-2xl shadow-2xl overflow-hidden font-sans border-t-2 border-t-[#E93984]">
                  {/* Subtle Sub-header */}
                  <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between text-xs">
                    <span className="font-bold tracking-wider uppercase text-[11px] text-slate-200 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E93984]" />
                      11 Product Categories
                    </span>
                    <a
                      href={localizePath('/products', currentLang)}
                      onClick={() => {
                        setIsProductsOpen(false);
                        setHoveredCategoryId(null);
                      }}
                      className="text-[#FC63A7] hover:text-white font-semibold text-[11px] flex items-center gap-1 transition-colors"
                    >
                      <span>Catalogue</span>
                      <span>→</span>
                    </a>
                  </div>

                  {/* Layout: Single Column (Categories Only) OR Two Columns (Categories + Products when category hovered) */}
                  <div className="flex min-h-[380px] max-h-[460px]">
                    {/* Categories Column */}
                    <div
                      className={`${
                        hoveredCategoryId ? 'w-[280px] border-r border-slate-200/80' : 'w-full'
                      } bg-slate-50/90 p-2 space-y-0.5 overflow-y-auto shrink-0 transition-all`}
                    >
                      {CATEGORIES_MANIFEST.map((cat, idx) => {
                        const isSelected = cat.id === hoveredCategoryId;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setHoveredCategoryId(cat.id)}
                            onClick={() => {
                              const targetLink = localizePath(
                                `/category/${cat.id}`,
                                currentLang
                              );
                              setIsProductsOpen(false);
                              setHoveredCategoryId(null);
                              navigateToUrl(targetLink);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between cursor-pointer group ${
                              isSelected
                                ? 'bg-white text-[#E93984] font-bold shadow-sm border border-pink-200/80'
                                : 'text-slate-700 hover:bg-white/80 hover:text-slate-900 font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span
                                className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono shrink-0 ${
                                  isSelected
                                    ? 'bg-[#E93984] text-white font-bold'
                                    : 'bg-slate-200 text-slate-600 group-hover:bg-slate-300'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <span className="truncate">{cat.title}</span>
                            </span>
                            <span
                              className={`text-[11px] font-mono transition-transform ${
                                isSelected
                                  ? 'text-[#E93984] translate-x-0.5 font-bold'
                                  : 'text-slate-400 group-hover:text-slate-600'
                              }`}
                            >
                              ›
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Right: Products of the Currently Hovered Category ONLY when a category is hovered */}
                    {hoveredCategoryId && activeCategory && (
                      <div className="flex-1 p-4 bg-white flex flex-col justify-between overflow-y-auto animate-fadeIn">
                        <div>
                          {/* Category Title & Quick Link */}
                          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                            <div>
                              <span className="text-[10px] uppercase font-mono font-bold text-[#E93984]">
                                {activeCategory.countBadge}
                              </span>
                              <h3 className="text-sm font-extrabold text-[#0C225E] leading-tight">
                                {activeCategory.title}
                              </h3>
                            </div>
                            <a
                              href={localizePath(activeCategory.viewAllLink, currentLang)}
                              onClick={() => {
                                setIsProductsOpen(false);
                                setHoveredCategoryId(null);
                              }}
                              className="text-[11px] font-semibold text-[#0C225E] hover:text-[#E93984] transition-colors"
                            >
                              View All →
                            </a>
                          </div>

                          {/* Category Products List */}
                          <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
                            {activeCategory.products.map((prod, pIdx) => (
                              <a
                                key={pIdx}
                                href={localizePath(prod.link, currentLang)}
                                onClick={() => {
                                  setIsProductsOpen(false);
                                  setHoveredCategoryId(null);
                                }}
                                className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group cursor-pointer"
                              >
                                {/* Real Product Thumbnail Image */}
                                <div className="w-10 h-10 rounded-md bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    className="w-full h-full object-contain"
                                    loading="lazy"
                                    width="40"
                                    height="40"
                                  />
                                </div>

                                {/* Product Info */}
                                <div className="min-w-0 flex-1">
                                  <h4 className="text-xs font-semibold text-slate-800 group-hover:text-[#E93984] truncate transition-colors leading-tight">
                                    {prod.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 truncate mt-0.5 font-normal">
                                    {prod.spec}
                                  </p>
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Footer Note */}
                        <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                          <span>SS 304 &amp; SS 316L • EN 10204 3.1</span>
                          <a
                            href={localizePath('/products', currentLang)}
                            onClick={() => {
                              setIsProductsOpen(false);
                              setHoveredCategoryId(null);
                            }}
                            className="text-[#E93984] font-bold hover:underline"
                          >
                            All Categories →
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 6th: About Us pops in center -> stays in center */}
          <a
            href={localizePath('/about', currentLang)}
<<<<<<< HEAD
            style={{ '--nav-from-x': '0px', animationDelay: '1.30s' }}
            className="lotus-nav-item px-3 py-1.5 rounded-lg text-slate-800 hover:text-[#E93984] hover:bg-slate-50 transition-colors whitespace-nowrap"
=======
            className="px-2.5 py-1.5 rounded-lg text-[#001B5E] hover:text-[#D1005E] hover:bg-[#F3F7FF] transition-colors whitespace-nowrap"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
          >
            {t('nav_about', 'About Us')}
          </a>

          {/* 4th: News & Social pops in center -> moves next to Contact Us */}
          <a
            href={localizePath('/news', currentLang)}
<<<<<<< HEAD
            style={{ '--nav-from-x': '-135px', animationDelay: '0.80s' }}
            className="lotus-nav-item px-3 py-1.5 rounded-lg text-slate-800 hover:text-[#E93984] hover:bg-slate-50 transition-colors whitespace-nowrap"
=======
            className="px-2.5 py-1.5 rounded-lg text-[#001B5E] hover:text-[#D1005E] hover:bg-[#F3F7FF] transition-colors whitespace-nowrap"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
          >
            {t('nav_news_social', 'News & Social')}
          </a>

          {/* 2nd: Contact Us pops in center -> moves to opposite right side */}
          <a
            href={localizePath('/contact', currentLang)}
<<<<<<< HEAD
            style={{ '--nav-from-x': '-230px', animationDelay: '0.30s' }}
            className="lotus-nav-item px-3 py-1.5 rounded-lg text-slate-800 hover:text-[#E93984] hover:bg-slate-50 transition-colors whitespace-nowrap"
=======
            className="px-2.5 py-1.5 rounded-lg text-[#001B5E] hover:text-[#D1005E] hover:bg-[#F3F7FF] transition-colors whitespace-nowrap"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
          >
            {t('nav_contact', 'Contact Us')}
          </a>
        </nav>

<<<<<<< HEAD
        {/* 3. Action Controls (Right): Search Bar with Persistent Search Icon + Direct Filter Button + Profile Icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative w-48 sm:w-64 md:w-72" ref={searchContainerRef}>
=======
        {/* 3. Action Controls (Right): Direct Input Search Bar + Profile Icon + Mobile Toggle */}
        <div className="flex items-center gap-3 ml-auto pl-2 shrink-0">
          {/* Direct Search Bar in Navbar */}
          <div className="relative w-40 sm:w-48 lg:w-56" ref={searchContainerRef}>
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              {/* Persistent Search Icon (Always visible even when input is focused/clicked) */}
              <span
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 flex items-center justify-center z-10"
                aria-hidden="true"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                  setIsFilterOpen(false);
                }}
                onFocus={() => {
                  if (searchQuery.trim()) setIsSearchFocused(true);
                }}
                placeholder={t('search_placeholder_short', 'Search products, sizes...')}
                className="w-full h-9 pl-9 pr-16 rounded-full bg-slate-100 hover:bg-slate-200/80 focus:bg-white text-xs text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#E93984] focus:ring-2 focus:ring-[#E93984]/20 outline-none transition-all shadow-inner"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearchFocused(false);
                  }}
                  className="absolute right-9 text-slate-400 hover:text-slate-600 text-xs cursor-pointer p-0.5"
                  title="Clear search"
                >
                  ✕
                </button>
              )}

              {/* Direct Filter Button inside Search Bar (Right Corner towards Profile Icon) */}
              <button
                type="button"
                onClick={() => {
                  setIsFilterOpen((prev) => !prev);
                  setIsSearchFocused(false);
                }}
                className={`absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  isFilterOpen || filterGrade !== 'all' || filterCategory !== 'all'
                    ? 'bg-[#E93984] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-[#E93984] border border-slate-200/80'
                }`}
                title="Filter products by grade or category"
                aria-label="Filter products"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </button>
            </form>

            {/* Quick Filter Popover */}
            {isFilterOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 z-50 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold text-[#0C225E] uppercase tracking-wider">
                    Quick Product Filter
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterGrade('all');
                      setFilterCategory('all');
                    }}
                    className="text-[11px] font-semibold text-[#E93984] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Material Grade</label>
                  <div className="flex gap-1.5">
                    {['all', 'SS 304', 'SS 316L'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setFilterGrade(g)}
                        className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          filterGrade === g
                            ? 'bg-[#0C225E] text-white border-[#0C225E]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {g === 'all' ? 'All Grades' : g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Category</label>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 bg-white focus:border-[#E93984] outline-none"
                  >
                    <option value="all">All 11 Categories</option>
                    {CATEGORIES_MANIFEST.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="w-full py-2 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Apply Filter &amp; Browse →
                </button>
              </div>
            )}

            {/* Live Search Results Dropdown Anchored Directly Under Navbar Search Bar */}
            {isSearchFocused && searchQuery.trim() && (
              <div
                className="absolute right-0 mt-2 w-72 sm:w-88 md:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden divide-y divide-slate-100"
                role="listbox"
              >
                <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                  <span>Matching Products ({searchResults.length})</span>
                  <span className="text-[9px] text-slate-400">Press Enter to view all</span>
                </div>

                {searchResults.length > 0 ? (
                  <div className="py-1 max-h-72 overflow-y-auto">
                    {searchResults.map((item) => (
                      <a
                        key={item.id}
                        href={localizePath(`/product/${item.slug}`, currentLang)}
                        onClick={() => {
                          setIsSearchFocused(false);
                          setSearchQuery('');
                        }}
                        className="px-3 py-2 flex items-center gap-3 hover:bg-pink-50/50 transition-colors cursor-pointer group"
                      >
                        <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain"
                            loading="lazy"
                            width="36"
                            height="36"
                          />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <div className="text-xs font-bold text-slate-800 group-hover:text-[#E93984] truncate transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {item.category} • {item.material}
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-300 group-hover:text-[#E93984] transition-colors">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-4 text-center text-xs text-slate-500">
                    No products found for "{searchQuery}".
                  </div>
                )}

                <div className="p-2 bg-slate-50 text-center">
                  <a
                    href={localizePath(`/products?search=${encodeURIComponent(searchQuery.trim())}`, currentLang)}
                    onClick={() => {
                      setIsSearchFocused(false);
                      setSearchQuery('');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E93984] hover:underline"
                  >
                    <span>View all results in Catalogue</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Clean User Profile Button (Icon Only — Zero Text) */}
          <a
            href={
              isAuthenticated
                ? user?.role === 'staff' || user?.role === 'admin'
                  ? '#crm/dashboard'
                  : '#account'
                : '#login'
            }
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-[#0C225E] flex items-center justify-center transition-all border border-slate-200/70 cursor-pointer shrink-0"
            title={isAuthenticated ? `User Account: ${user?.name}` : 'User Profile & Sign In'}
            aria-label="User Profile"
            id="nav-user-profile-btn"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </a>

          {/* Mobile Navigation Drawer Trigger */}
          <button
            type="button"
            className="xl:hidden w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0"
            onClick={onToggleMobile}
            aria-label="Toggle Navigation Drawer"
          >
            <span className="w-4 h-0.5 bg-current rounded-full" />
            <span className="w-4 h-0.5 bg-current rounded-full" />
            <span className="w-4 h-0.5 bg-current rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
