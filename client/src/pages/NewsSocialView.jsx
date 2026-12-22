import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/common/PageHero';
import { CONFIG } from '../data/siteData';

const STORAGE_KEY = 'lotus_news_posts';

export const NewsSocialView = ({ onOpenEnquiry }) => {
  const { t, currentLang, localizePath } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'oldest'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const loadPosts = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : [];
        const list = Array.isArray(parsed) ? parsed : [];
        setPosts(list);

        // If URL has ?article=<id>, auto-open that article reader
        if (typeof window !== 'undefined') {
          const params = new URLSearchParams(window.location.search);
          const articleId = params.get('article');
          if (articleId) {
            const match = list.find((p) => String(p.id) === String(articleId));
            if (match) {
              setActiveArticle(match);
            }
          }
        }
      } catch {
        setPosts([]);
      }
    };

    loadPosts();
    window.addEventListener('lotus-news-updated', loadPosts);
    window.addEventListener('storage', loadPosts);
    return () => {
      window.removeEventListener('lotus-news-updated', loadPosts);
      window.removeEventListener('storage', loadPosts);
    };
  }, []);

  // Derive available categories dynamically alongside core defaults
  const categories = useMemo(() => {
    const base = ['All', 'Company News', 'Trade Fair', 'Product Release', 'Social Responsibility'];
    posts.forEach((p) => {
      if (p.category && !base.includes(p.category)) {
        base.push(p.category);
      }
    });
    return base;
  }, [posts]);

  // Sorted & Filtered list (both new and old)
  const filteredPosts = useMemo(() => {
    const getTimestamp = (p) => new Date(p.updatedAt || p.createdAt || p.date || 0).getTime() || 0;

    return [...posts]
      .sort((a, b) => {
        const diff = getTimestamp(b) - getTimestamp(a);
        return sortOrder === 'newest' ? diff : -diff;
      })
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            (p.title && p.title.toLowerCase().includes(q)) ||
            (p.summary && p.summary.toLowerCase().includes(q)) ||
            (p.content && p.content.toLowerCase().includes(q)) ||
            (p.category && p.category.toLowerCase().includes(q)) ||
            (p.author && p.author.toLowerCase().includes(q))
          );
        }
        return true;
      });
  }, [posts, selectedCategory, sortOrder, searchQuery]);

  const rawWaNumber = (CONFIG.whatsapp || CONFIG.whatsappNumber || '919867304316').replace(/\D/g, '');

  return (
    <div className="news-social-page bg-white text-slate-900 min-h-screen">
      {/* 1. Hero Header */}
      <PageHero
<<<<<<< HEAD
        video="/assets/videos/heroes/page-news.mp4"
        image="/assets/images/products images/cover page/TPM-202.jpg"
=======
        image="/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
        badge="Corporate Communications & Community Updates"
        title={t('news_social_title', 'News and Social Activities')}
        subtitle="Official Press Releases, Trade Exhibitions, Product Announcements & CSR Milestones"
        description="Browse our complete chronological archive of Lotus Tubes engineering news, pharmaceutical exhibition appearances, quality updates, and social responsibility initiatives."
        stats={[
          { value: `${posts.length} Published`, label: 'Total Archive Stories' },
          { value: 'Real-Time', label: 'Synced from Admin Desk' },
          { value: 'Est. 1989', label: 'Mumbai Heritage' },
          { value: 'Global Reach', label: '12+ Export Markets' }
        ]}
        actions={[
          <button
            key="rfq"
            type="button"
            onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Corporate News & Sales Inquiry')}
            className="btn btn--primary"
          >
            Request RFQ &rarr;
          </button>,
          <a
            key="admin"
            href="#crm/news-social"
            className="btn btn--outline"
          >
            ⚙️ Manage in Admin Portal
          </a>
        ]}
      />

      {/* 2. Complete News & Social Archive Section (Old & New) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Filter, Search & Sort Controls */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 mb-10 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news, announcements, exhibitions..."
                className="w-full h-10 px-4 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#E93984] focus:ring-2 focus:ring-[#E93984]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="news-sort-select" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Sort Archive:
              </label>
              <select
                id="news-sort-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="h-10 px-3 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#E93984]"
              >
                <option value="newest">Latest Updated First (Newest → Oldest)</option>
                <option value="oldest">Chronological Archive (Oldest → Newest)</option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0C225E] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-[#E93984] border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto text-xs font-mono text-slate-500">
              Showing {filteredPosts.length} of {posts.length} updates
            </span>
          </div>
        </div>

        {/* Archive Grid */}
        {filteredPosts.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-12 sm:p-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-pink-50 text-[#E93984] flex items-center justify-center text-3xl mx-auto mb-4">
              📰
            </div>
            <h2 className="text-xl font-bold text-[#0C225E] mb-2">
              {posts.length === 0
                ? 'No News or Social Activity Articles Published Yet'
                : 'No Articles Match Current Filters'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              {posts.length === 0
                ? 'Official company press releases, trade fair exhibitions, and CSR updates created by the administration team will appear here.'
                : 'Try resetting the category filter or clearing your search keywords to view all old and new articles.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {posts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#0C225E] text-white text-xs font-bold cursor-pointer"
                >
                  Show All Articles
                </button>
              )}
              <a
                href="#crm/news-social"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] text-white text-xs font-bold shadow-md"
              >
                <span>Open Super Admin News Manager</span>
                <span>→</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post, idx) => {
              const isMostRecent = sortOrder === 'newest' && idx === 0 && selectedCategory === 'All' && !searchQuery.trim();
              return (
                <article
                  key={post.id}
                  className={`bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between ${
                    isMostRecent ? 'border-[#E93984]/60 ring-2 ring-[#E93984]/15' : 'border-slate-200'
                  }`}
                >
                  {post.imageUrl && (
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      {isMostRecent && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#E93984] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                          ★ Latest Update
                        </span>
                      )}
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-2.5 font-mono">
                        <span className="px-2.5 py-0.5 rounded bg-pink-50 text-[#E93984] font-bold text-[10px] uppercase">
                          {post.category || 'Company News'}
                        </span>
                        <span>{post.date}</span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#0C225E] leading-snug mb-2">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400 font-medium truncate">
                        By {post.author || 'Lotus Tubes Editorial'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(post)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-[#E93984] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <span>Read More</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 animate-fadeIn">
            {activeArticle.imageUrl && (
              <div className="relative h-64 sm:h-80 w-full bg-slate-100">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-[#E93984] text-white font-bold flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                  aria-label="Close article"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-pink-50 text-[#E93984] text-xs font-bold uppercase tracking-wider">
                    {activeArticle.category || 'Company News'}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{activeArticle.date}</span>
                </div>
                {!activeArticle.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C225E] leading-tight mb-3">
                {activeArticle.title}
              </h2>
              <div className="text-xs text-slate-500 font-medium mb-6 pb-4 border-b border-slate-200">
                Published by <strong className="text-slate-800">{activeArticle.author || 'Lotus Tubes Editorial'}</strong>
              </div>

              <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed mb-5 bg-slate-50 p-4 rounded-xl border-l-4 border-[#E93984]">
                {activeArticle.summary}
              </p>

              {activeArticle.content && (
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line mb-8">
                  {activeArticle.content}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-200">
                <a
                  href={`https://wa.me/${rawWaNumber}?text=${encodeURIComponent(`Hello Lotus Tubes, regarding your update: "${activeArticle.title}"`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold"
                >
                  <span>💬 Connect Regarding This Update</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsSocialView;
