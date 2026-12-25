import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, Clock, X, Sparkles } from 'lucide-react';
import { getCombinedNewsPosts } from '../../data/newsData';
import { CONFIG } from '../../data/siteData';

export const NewsSocialShowcaseSection = ({ onNavigate }) => {
  const reducedMotion = useReducedMotion();
  const [activeArticle, setActiveArticle] = useState(null);

  const featuredPosts = useMemo(() => {
    const all = getCombinedNewsPosts();
    return [...all]
      .sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0))
      .slice(0, 4);
  }, []);

  const rawWaNumber = (CONFIG.whatsapp || CONFIG.whatsappNumber || '919867304316').replace(/\D/g, '');

  return (
    <section className="le-news-band" id="news-social" aria-label="News and Social Activity">
      {/* Ambient Video + Motion Graphics Backdrop */}
      <div className="le-news-bg" aria-hidden="true">
        <video
          src="/assets/videos/heroes/page-news.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="le-news-bg-video"
        />
        <div className="le-news-bg-scrim" />
        <div className="le-news-bg-grid" />

        {/* Subtle Animated Orbital Motion Graphics */}
        <svg className="le-news-motion-svg" viewBox="0 0 1200 600" fill="none" preserveAspectRatio="xMidYMid slice">
          <motion.circle
            cx="1020"
            cy="140"
            r="210"
            stroke="rgba(47, 99, 255, 0.25)"
            strokeWidth="1.2"
            strokeDasharray="8 12"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '1020px 140px' }}
          />
          <motion.circle
            cx="180"
            cy="480"
            r="160"
            stroke="rgba(92, 174, 192, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 10"
            animate={reducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '180px 480px' }}
          />
        </svg>
      </div>

      <div className="le-container le-news-inner">
        <div className="le-sec-head le-news-head">
          <div>
            <span className="le-kicker" style={{ color: '#7aa2ff' }}>
              <Sparkles size={12} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-1px' }} />
              06 · NEWS &amp; SOCIAL ACTIVITY
            </span>
            <h2 className="le-sec-title" style={{ color: '#ffffff' }}>
              Field Updates &amp; Community Impact
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '14px', maxWidth: '420px' }}>
            <p className="le-sec-sub" style={{ color: 'rgba(255,255,255,0.74)' }}>
              Exhibition highlights, clean-water CSR initiatives, inventory expansions, and technical briefings from
              Lotus Tubes Mumbai.
            </p>
            <a
              href="/news"
              className="le-btn fill"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/news');
                }
              }}
            >
              <span>Show More News &amp; Activities</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* 4 Blog-like Cards */}
        <div className="le-news-grid">
          {featuredPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reducedMotion ? undefined : { y: -5 }}
              className="le-news-card"
              onClick={() => setActiveArticle(post)}
            >
              <div className="le-news-card-media">
                <img src={post.imageUrl} alt={post.title} loading="lazy" />
                <span className="le-news-cat le-mono">{post.category}</span>
              </div>

              <div className="le-news-card-body">
                <div className="le-news-meta le-mono">
                  <span>
                    <Calendar size={11} />
                    {post.date}
                  </span>
                  {post.readTime && (
                    <span>
                      <Clock size={11} />
                      {post.readTime}
                    </span>
                  )}
                </div>

                <h3 className="le-news-card-title">{post.title}</h3>
                <p className="le-news-card-desc">{post.summary}</p>

                <div className="le-news-card-foot">
                  <span className="le-news-author">{post.author}</span>
                  <span className="le-news-read le-mono">
                    Read <ArrowUpRight size={12} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Quick Reader Modal */}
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
                    href={`https://wa.me/${rawWaNumber}?text=${encodeURIComponent(`Hello Lotus Tubes, regarding "${activeArticle.title}"`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="le-btn fill"
                  >
                    Connect on WhatsApp ↗
                  </a>
                  <a
                    href="/news"
                    className="le-btn line"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        setActiveArticle(null);
                        onNavigate('/news');
                      }
                    }}
                  >
                    Open Full News Page →
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default NewsSocialShowcaseSection;
