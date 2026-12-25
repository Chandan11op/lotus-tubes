import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, Clock, Search, X, Sparkles } from 'lucide-react';
import { CONFIG } from '../data/siteData';
import { getCombinedNewsPosts } from '../data/newsData';
import '../styles/lotusEditorial.css';

export const NewsSocialView = ({ onOpenEnquiry }) => {
  const reducedMotion = useReducedMotion();
  const [posts, setPosts] = useState(() => getCombinedNewsPosts());
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const loadPosts = () => {
      const list = getCombinedNewsPosts();
      setPosts(list);
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const articleId = params.get('article');
        if (articleId) {
          const match = list.find((p) => String(p.id) === String(articleId));
          if (match) setActiveArticle(match);
        }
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

  const categories = useMemo(() => {
    const base = ['All', 'Company News', 'Trade Fair', 'Product Release', 'Social Responsibility'];
    posts.forEach((p) => {
      if (p.category && !base.includes(p.category)) base.push(p.category);
    });
    return base;
  }, [posts]);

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

  const leadPost = filteredPosts[0] || null;
  const gridPosts = leadPost ? filteredPosts.slice(1) : [];
  const rawWaNumber = (CONFIG.whatsapp || CONFIG.whatsappNumber || '919867304316').replace(/\D/g, '');

  return (
    <div className="le-root le-news-page">
      {/* 1. Editorial Motion Hero with Background Video & Motion Graphics */}
      <section className="le-subhero">
        <div className="le-subhero-bg" aria-hidden="true">
          <video
            src="/assets/videos/heroes/page-news.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="le-subhero-video"
          />
          <div className="le-subhero-scrim" />
          <div className="le-subhero-grid" />
          <svg className="le-tp-orbit-svg" viewBox="0 0 800 500" fill="none">
            <motion.circle
              cx="650"
              cy="200"
              r="190"
              stroke="rgba(47, 99, 255, 0.35)"
              strokeWidth="1"
              strokeDasharray="6 10"
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '650px 200px' }}
            />
          </svg>
        </div>

        <div className="le-container le-subhero-inner">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="le-mono le-subhero-kicker">
              <Sparkles size={12} />
              LOTUS TUBES JOURNAL · NEWS &amp; SOCIAL ACTIVITIES
            </span>
            <h1 className="le-subhero-title">
              Industry Updates &amp; <span>Community Impact</span>
            </h1>
            <p className="le-subhero-desc">
              Official announcements, pharmaceutical exhibition showcases, inventory milestones, and social
              responsibility initiatives across Maharashtra and our global export corridors.
            </p>
            <div className="le-subhero-actions">
              <button
                type="button"
                className="le-btn fill"
                onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'News & Corporate Inquiry')}
              >
                Connect With Our Desk <ArrowUpRight size={14} />
              </button>
              <a href="#news-archive" className="le-btn line" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
                Browse {posts.length} Stories ↓
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Archive Filters & Stories */}
      <section className="le-section" id="news-archive">
        <div className="le-container">
          <div className="le-toolbar">
            <div className="le-tabs" role="tablist" aria-label="News categories">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`le-tab ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="le-news-cat-pill"
                        className="le-tab-bg"
                        transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="le-tab-label">{cat}</span>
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stories, exhibitions, CSR..."
                  aria-label="Search news and social activity"
                />
              </div>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="le-search-input"
                style={{ minWidth: '170px', cursor: 'pointer' }}
                aria-label="Sort articles"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 20px', border: '1px dashed var(--hair)', borderRadius: '18px' }}>
              <h2 style={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: '30px', textTransform: 'uppercase', marginBottom: '8px' }}>
                No Matching Stories Found
              </h2>
              <p style={{ color: 'var(--muted)', marginBottom: '18px' }}>
                Reset filters to inspect all published news and social responsibility updates.
              </p>
              <button
                type="button"
                className="le-btn fill"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                Show All Stories
              </button>
            </div>
          ) : (
            <>
              {/* Featured Lead Story */}
              {leadPost && (
                <motion.article
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="le-news-lead-card"
                  onClick={() => setActiveArticle(leadPost)}
                >
                  <div className="le-news-lead-media">
                    <img src={leadPost.imageUrl} alt={leadPost.title} />
                    <span className="le-news-cat le-mono">{leadPost.category}</span>
                  </div>
                  <div className="le-news-lead-body">
                    <div className="le-news-meta le-mono" style={{ color: 'var(--muted)' }}>
                      <span><Calendar size={12} /> {leadPost.date}</span>
                      {leadPost.readTime && <span><Clock size={12} /> {leadPost.readTime}</span>}
                      <span>· Featured Story</span>
                    </div>
                    <h2>{leadPost.title}</h2>
                    <p>{leadPost.summary}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid var(--hair)' }}>
                      <span className="le-mono" style={{ fontSize: '11px', color: 'var(--muted)' }}>
                        By {leadPost.author}
                      </span>
                      <span className="le-btn fill" style={{ height: '38px', padding: '0 18px', fontSize: '11px' }}>
                        Read Full Article <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              )}

              {/* Remaining Stories Grid */}
              {gridPosts.length > 0 && (
                <div className="le-news-page-grid">
                  {gridPosts.map((post, idx) => (
                    <motion.article
                      key={post.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      className="le-news-light-card"
                      onClick={() => setActiveArticle(post)}
                    >
                      <div className="le-news-card-media">
                        <img src={post.imageUrl} alt={post.title} loading="lazy" />
                        <span className="le-news-cat le-mono">{post.category}</span>
                      </div>
                      <div className="le-news-light-body">
                        <div className="le-news-meta le-mono" style={{ color: 'var(--muted)' }}>
                          <span><Calendar size={11} /> {post.date}</span>
                          {post.readTime && <span><Clock size={11} /> {post.readTime}</span>}
                        </div>
                        <h3>{post.title}</h3>
                        <p>{post.summary}</p>
                        <div className="le-news-light-foot">
                          <span>{post.author}</span>
                          <span className="le-mono" style={{ color: 'var(--cobalt)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            Read <ArrowUpRight size={12} />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="le-news-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="le-news-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {activeArticle.imageUrl && (
                <div className="le-news-modal-media">
                  <img src={activeArticle.imageUrl} alt={activeArticle.title} />
                  <button
                    type="button"
                    className="le-news-modal-close"
                    onClick={() => setActiveArticle(null)}
                    aria-label="Close article"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              <div className="le-news-modal-body">
                <div className="le-news-modal-meta le-mono">
                  <span className="le-news-cat-dark">{activeArticle.category}</span>
                  <span>{activeArticle.date}</span>
                  {activeArticle.readTime && <span>· {activeArticle.readTime}</span>}
                </div>

                <h3>{activeArticle.title}</h3>
                <p className="le-news-modal-author">By {activeArticle.author || 'Lotus Tubes Editorial'}</p>
                <p className="le-news-modal-lead">{activeArticle.summary}</p>
                {activeArticle.content && (
                  <div className="le-news-modal-content">{activeArticle.content}</div>
                )}

                <div className="le-news-modal-actions">
                  <a
                    href={`https://wa.me/${rawWaNumber}?text=${encodeURIComponent(`Hello Lotus Tubes, regarding your update: "${activeArticle.title}"`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="le-btn fill"
                  >
                    Connect on WhatsApp ↗
                  </a>
                  <button
                    type="button"
                    className="le-btn line"
                    onClick={() => setActiveArticle(null)}
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NewsSocialView;
