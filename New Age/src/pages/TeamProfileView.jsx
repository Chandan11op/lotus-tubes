import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Mail, MessageCircle, CheckCircle2, Sparkles, Briefcase } from 'lucide-react';
import { TEAM_PORTFOLIO_PROFILES, getTeamProfileBySlug } from '../data/teamProfiles';
import { CONFIG } from '../data/siteData';
import '../styles/lotusEditorial.css';

export const TeamProfileView = ({ slug, onNavigate, onOpenEnquiry }) => {
  const reducedMotion = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState(() => getTeamProfileBySlug(slug).slug);

  useEffect(() => {
    setActiveSlug(getTeamProfileBySlug(slug).slug);
  }, [slug]);

  const profile = getTeamProfileBySlug(activeSlug);

  const switchProfile = (nextSlug) => {
    setActiveSlug(nextSlug);
    if (onNavigate) {
      onNavigate(`/team/${nextSlug}`);
    } else if (window.history && window.history.pushState) {
      window.history.pushState({}, '', `/team/${nextSlug}`);
    }
  };

  const waText = `Hello ${profile.name} (${profile.role}), I connected from your Lotus Tubes portfolio page regarding sanitary stainless steel requirements.`;
  const waHref = `https://wa.me/${profile.whatsapp || CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;

  return (
    <div className="le-root le-team-page">
      {/* HERO WITH LOOPING BACKGROUND VIDEO & KINETIC MOTION GRAPHICS */}
      <section className="le-tp-hero">
        <div className="le-tp-bg" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.video
              key={profile.backgroundVideo}
              src={profile.backgroundVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.28 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="le-tp-bg-video"
            />
          </AnimatePresence>
          <div className="le-tp-bg-grid" />
          <div className="le-tp-bg-glow" />

          {/* Motion Graphics Orbital Rings */}
          <svg className="le-tp-orbit-svg" viewBox="0 0 800 500" fill="none">
            <motion.circle
              cx="620"
              cy="220"
              r="180"
              stroke="rgba(47, 99, 255, 0.28)"
              strokeWidth="1"
              strokeDasharray="6 10"
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '620px 220px' }}
            />
            <motion.circle
              cx="620"
              cy="220"
              r="128"
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth="1"
              strokeDasharray="3 8"
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '620px 220px' }}
            />
          </svg>
        </div>

        <div className="le-container le-tp-inner">
          {/* Top Breadcrumb + Team Member Switcher */}
          <div className="le-tp-topbar">
            <a
              href="/"
              className="le-tp-back le-mono"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/');
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
                  }, 220);
                }
              }}
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </a>

            <div className="le-tp-switcher" role="tablist" aria-label="Switch team portfolio">
              {TEAM_PORTFOLIO_PROFILES.map((member) => {
                const isActive = member.slug === profile.slug;
                return (
                  <button
                    key={member.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => switchProfile(member.slug)}
                    className={`le-tp-switch-pill ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="le-team-switch-bg"
                        className="le-tp-switch-bg"
                        transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <img src={member.photo} alt="" style={{ objectPosition: member.focalPoint }} />
                    <span>{member.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Profile Split Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={profile.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="le-tp-stage"
            >
              {/* Left Column: Portrait Frame + Live Status + Metrics */}
              <div className="le-tp-portrait-col">
                <motion.div
                  whileHover={reducedMotion ? undefined : { y: -4, rotateY: 3 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="le-tp-portrait-card"
                >
                  <div className="le-tp-portrait-frame">
                    <img
                      src={profile.photo}
                      alt={`${profile.name} — ${profile.role}`}
                      style={{ objectPosition: profile.focalPoint }}
                    />
                    <div className="le-tp-portrait-scan" aria-hidden="true" />
                  </div>
                  <div className="le-tp-portrait-meta">
                    <span className="le-mono le-tp-status-pill">
                      <span className="le-tp-status-dot" />
                      {profile.department}
                    </span>
                    <div className="le-tp-metrics">
                      {profile.impactMetrics.map((m) => (
                        <div key={m.label} className="le-tp-metric-box">
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Portfolio Narrative, Quote, Work Scope & Actions */}
              <div className="le-tp-info-col">
                <span className="le-mono le-tp-kicker">
                  <Sparkles size={13} />
                  {profile.badge}
                </span>

                <h1 className="le-tp-name">{profile.name}</h1>
                <div className="le-tp-role">{profile.role} · {profile.location}</div>

                <p className="le-tp-headline">{profile.headline}</p>
                <p className="le-tp-summary">{profile.summary}</p>

                <blockquote className="le-tp-quote">
                  “{profile.quote}”
                </blockquote>

                <div className="le-tp-tags">
                  {profile.specialties.map((tag) => (
                    <span key={tag} className="le-tp-tag le-mono">
                      <CheckCircle2 size={12} />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="le-tp-actions">
                  <button
                    type="button"
                    className="le-btn fill"
                    onClick={() =>
                      onOpenEnquiry &&
                      onOpenEnquiry(null, `Direct Desk Inquiry for ${profile.name} (${profile.department})`)
                    }
                  >
                    <span>Send Requirement to {profile.name.split(' ')[0]}</span>
                    <ArrowUpRight size={14} />
                  </button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="le-btn line"
                  >
                    <MessageCircle size={14} />
                    <span>WhatsApp Desk</span>
                  </a>
                  <a href={`mailto:${profile.email}`} className="le-tp-email-link le-mono">
                    <Mail size={13} />
                    <span>{profile.email}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* WHAT THEY DO — FOCUSED WORK & RESPONSIBILITIES */}
      <section className="le-section le-tp-work-sec">
        <div className="le-container">
          <div className="le-sec-head" style={{ marginBottom: '28px' }}>
            <div>
              <span className="le-kicker">
                <Briefcase size={12} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-1px' }} />
                ROLE PORTFOLIO · CORE WORKFLOW
              </span>
              <h2 className="le-sec-title" style={{ fontSize: 'clamp(34px, 4.2vw, 58px)' }}>
                How {profile.name.split(' ')[0]} Supports Your Line
              </h2>
            </div>
            <p className="le-sec-sub">
              Focused operational ownership ensuring every sanitary specification, certificate, and dispatch arrives accurately.
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`work-${profile.slug}`}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              className="le-tp-work-grid"
            >
              {profile.workResponsibilities.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="le-tp-work-card"
                >
                  <div className="le-tp-work-step le-mono">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default TeamProfileView;
