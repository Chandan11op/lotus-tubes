import React, { useEffect, useRef, useState } from 'react';
import { HeroAssemblyCanvas, HERO_FRAME_COUNT } from '../components/showcase/HeroAssemblyCanvas';
import { ScrollScrubTrack } from '../components/showcase/ScrollScrubTrack';
import { GroupMotionSequence } from '../components/showcase/GroupMotionSequence';
import { ShowcaseCatalogueSection } from '../components/showcase/ShowcaseCatalogueSection';
import { IndustriesShowcaseSection } from '../components/showcase/IndustriesShowcaseSection';
import { AI_TEAM_MEMBERS, CONFIG, LEADERSHIP } from '../data/siteData';
import { apiService } from '../services/api';
import '../styles/lotusEditorial.css';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

const HZ_STOPS = [
  [0, 'rgba(255,255,255,0)'],
  [0.985, 'rgba(238,242,255,0)'],
  [1, 'rgba(214,224,255,.6)'],
  [1.06, '#9fb2ff'],
  [1.14, '#5a80ff'],
  [1.236, '#2f63ff'],
  [1.32, '#5a80ff'],
  [1.42, '#a9bcff'],
  [1.53, '#dfe6ff'],
  [1.65, '#ffffff'],
];

const STATS_ITEMS = [
  { to: 1989, fmt: 'rawYear', suf: '', label: 'Established heritage in Mumbai, India' },
  { to: 39, fmt: 'i', suf: '+', label: 'Verified sanitary pipe, fitting & valve families' },
  { to: 0.38, fmt: 'd2', suf: ' µm', label: 'Target internal Ra on electropolished tubing' },
  { to: 12, fmt: 'i', suf: '+', label: 'Priority domestic & international export markets' },
  { fmt: 'raw', display: '3.1', label: 'EN 10204 material test traceability per supply' },
];

const HERO_CHAPTERS = [
  {
    id: 'exploded',
    step: '01 / 04 · Exploded Anatomy',
    shortLabel: 'Anatomy',
    targetProgress: 0.0,
    over: 'One hygienic standard',
    lines: ['Every weld', 'of the', 'line'],
    lede: 'SS 304 and SS 316L sanitary pipes, Tri-Clamp fittings and hygienic valves — supplied from Mumbai with EN 10204 3.1 traceability.',
  },
  {
    id: 'cavity-seal',
    step: '02 / 04 · PTFE Cavity & Core',
    shortLabel: 'Sealing',
    targetProgress: 0.34,
    over: 'Zero dead-leg engineering',
    lines: ['Precision', 'cavity', 'sealing'],
    lede: 'Virgin PTFE cavity-filled seats lock around a mirror-finished SS 316L full-bore ball — eliminating entrapment zones across CIP/SIP cycles.',
  },
  {
    id: 'clean-bore',
    step: '03 / 04 · 360° Clean Bore',
    shortLabel: 'Full Bore',
    targetProgress: 0.64,
    over: 'Blowout-proof hygienic flow',
    lines: ['True', 'full-bore', 'purity'],
    lede: 'Concentric Tri-Clamp ferrules align cleanly with Ra ≤ 0.38 µm internal polish and lockable lever actuation for uninterrupted sterile flow.',
  },
  {
    id: 'assembled',
    step: '04 / 04 · Assembled & Tested',
    shortLabel: 'Verified',
    targetProgress: 0.96,
    over: 'Ready for cleanroom service',
    lines: ['Built for', 'sterile', 'lines'],
    lede: 'Every 3-piece sanitary ball valve, pipe and fitting ships from our Mumbai desk pressure-tested with heat-number MTR documentation.',
  },
];

const getChapterForProgress = (p) => {
  if (p < 0.25) return 0;
  if (p < 0.52) return 1;
  if (p < 0.78) return 2;
  return 3;
};

const formatMetric = (v, f) => {
  if (f === 'd2') return v.toFixed(2);
  if (f === 'rawYear') return String(Math.round(v));
  return String(Math.round(v));
};

function runGlitch(el, delay) {
  if (!el || !el.animate) return null;
  return el.animate(
    [
      {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
        transform: 'translateX(-.05em)',
        textShadow: '-.12em 0 0 rgba(47,99,255,.8),.07em 0 0 rgba(17,17,17,.25)',
      },
      {
        opacity: 1,
        clipPath: 'inset(0 38% 0 0)',
        transform: 'translateX(.035em)',
        textShadow: '.09em 0 0 rgba(47,99,255,.65),-.05em 0 0 rgba(17,17,17,.3)',
        offset: 0.3,
      },
      {
        opacity: 0.8,
        clipPath: 'inset(0 0 0 0)',
        transform: 'translateX(-.018em)',
        textShadow: '-.045em 0 0 rgba(47,99,255,.55),.025em 0 0 rgba(17,17,17,.2)',
        offset: 0.55,
      },
      {
        opacity: 1,
        clipPath: 'inset(0 0 0 0)',
        transform: 'translateX(.008em)',
        textShadow: '.015em 0 0 rgba(47,99,255,.35),0 0 0 rgba(17,17,17,0)',
        offset: 0.78,
      },
      {
        opacity: 1,
        clipPath: 'inset(0 0 0 0)',
        transform: 'none',
        textShadow: '0 0 0 rgba(47,99,255,0),0 0 0 rgba(17,17,17,0)',
      },
    ],
    { duration: 900, delay, easing: 'steps(14,end)', fill: 'backwards' }
  );
}

function runFadeUp(el, delay, duration = 800, dy = 14) {
  if (!el || !el.animate) return null;
  const anim = el.animate(
    [{ opacity: 0, transform: `translateY(${dy}px)` }, { opacity: 1, transform: 'none' }],
    { duration, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
  );
  anim.onfinish = () => el.classList.remove('ent');
  return anim;
}

export const EditorialHomeView = ({ onNavigate, onOpenEnquiry, onNotify }) => {
  const rootRef = useRef(null);
  const hwrapRef = useRef(null);
  const heroRef = useRef(null);
  const gwrapRef = useRef(null);
  const hfRef = useRef(null);
  const copyRef = useRef(null);
  const hzRef = useRef(null);

  const trackRef = useRef(null);
  const sceneRef = useRef(null);
  const videoRef = useRef(null);
  const giantRef = useRef(null);
  const stripRef = useRef(null);
  const kmhRef = useRef(null);

  const heroProgressRef = useRef(0);
  const heroChapterRef = useRef(0);
  const scrubDistRef = useRef(2600);
  const frameBarRef = useRef(null);
  const frameReadoutRef = useRef(null);
  const scrollCueRef = useRef(null);

  const [heroChapterIdx, setHeroChapterIdx] = useState(0);
  const [stageOpacity, setStageOpacity] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Quick RFQ State
  const [rfqName, setRfqName] = useState('');
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqPhone, setRfqPhone] = useState('');
  const [rfqText, setRfqText] = useState('');
  const [rfqSubmitting, setRfqSubmitting] = useState(false);
  const [rfqStatus, setRfqStatus] = useState('');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const rootEl = rootRef.current;
    const hwrapEl = hwrapRef.current;
    const heroEl = heroRef.current;
    const gwrapEl = gwrapRef.current;
    const hfEl = hfRef.current;
    const copyEl = copyRef.current;
    const hzEl = hzRef.current;
    const trackEl = trackRef.current;
    const sceneEl = sceneRef.current;
    const videoEl = videoRef.current;
    const giantEl = giantRef.current;
    const stripEl = stripRef.current;
    const kmhEl = kmhRef.current;

    if (!rootEl || !heroEl || !trackEl || !sceneEl || !stripEl || !giantEl) return undefined;

    document.documentElement.classList.add('js-anim');

    const A = 2.2;
    let B = 1;
    let vw = 0;
    let vh = 0;
    let stripW = 0;
    let giantW = 0;
    let trackTop = 0;
    let hwrapH = 0;
    let scrubDist = 0;
    let exitDist = 0;
    let stickyMode = false;
    let entering = !reducedMotion;

    const hlLines = [...heroEl.querySelectorAll('.le-hl .ln')];
    const hfNav = [...heroEl.querySelectorAll('.le-logo, .le-vnav')];
    const cards = [...stripEl.querySelectorAll('.le-card')];

    const layout = () => {
      vw = document.documentElement.clientWidth;
      vh = document.documentElement.clientHeight;
      const port = vw <= vh;
      const land = !port && vh < 500;
      const phone = port;
      const hp = port || land || vw < 768;

      rootEl.classList.toggle('m-port', port);
      rootEl.classList.toggle('m-land', land);
      rootEl.classList.toggle('m-hp', hp);

      if (!phone) {
        const short = vh < 520;
        const uc = Math.min(vw / 1440, short ? Math.max(vh / 900, 0.6) : vh / 900);
        rootEl.style.setProperty('--uc', `${uc}px`);
        if (hfEl) hfEl.style.top = '';
        heroEl.style.height = '';
        rootEl.classList.toggle('sticky', !short);
        if (gwrapEl) gwrapEl.style.cssText = '';
        rootEl.style.setProperty('--us', `${vw / 1440}px`);
      } else {
        rootEl.classList.remove('sticky');
        heroEl.style.height = '';
        if (hfEl) hfEl.style.top = '';
        if (gwrapEl) gwrapEl.style.cssText = '';
      }

      const u = land ? vh / 430 : hp ? Math.min(vw / 430, 1.4) : Math.min(vw / 1440, vh / 960);
      rootEl.style.setProperty('--u', `${u}px`);

      const edge = hp ? 0.50 * vh : 0.56 * vh;
      const navClear = hp ? 58 : 68;
      if (videoEl) {
        const padX = hp ? 4 : Math.round(vw * 0.015);
        Object.assign(videoEl.style, {
          width: `${vw - padX * 2}px`,
          height: `${Math.max(220, edge - navClear - 8)}px`,
          left: `${padX}px`,
          top: `${navClear + 4}px`,
        });
      }
      sceneEl.style.setProperty('--edge-px', `${edge}px`);
      sceneEl.style.setProperty('--line', `${edge}px`);

      stripW = stripEl.scrollWidth;
      giantW = giantEl.scrollWidth;
      B = Math.max(1.4, (stripW / Math.max(1, vw)) * 0.95);
      trackEl.style.height = `${(1 + A + B) * vh}px`;

      stickyMode = rootEl.classList.contains('sticky');
      if (!stickyMode) {
        heroEl.style.visibility = '';
      }
      const scrubVh = stickyMode ? 3.2 : 2.2;
      const exitVh = stickyMode ? 1.0 : 1.0;
      scrubDist = scrubVh * vh;
      exitDist = exitVh * vh;
      scrubDistRef.current = scrubDist;
      hwrapH = scrubDist + exitDist;
      if (hwrapEl) {
        hwrapEl.style.height = `${hwrapH}px`;
      }
      trackTop = trackEl.getBoundingClientRect().top + window.scrollY;
    };

    const horizon = (e, o) => {
      if (!hzEl) return;
      if (o <= 0.002 || e > 1.04) {
        hzEl.style.display = 'none';
        return;
      }
      const Rx = Math.max(0.75 * vw, 0.9 * vh);
      const Ry = 0.72 * vh;
      const cy = e * vh - Ry;
      const st = HZ_STOPS.map(([r, c]) => `${c} ${(r * Rx).toFixed(1)}px`).join(',');
      hzEl.style.display = 'block';
      hzEl.style.opacity = o.toFixed(3);
      hzEl.style.background = `radial-gradient(${Rx.toFixed(1)}px ${Ry.toFixed(1)}px at 50% ${cy.toFixed(1)}px,${st})`;
    };

    const heroScroll = (y) => {
      const p = scrubDist > 0 ? clamp(y / scrubDist, 0, 1) : 1;
      heroProgressRef.current = p;

      if (p > 0.01 && entering) {
        entering = false;
        document.documentElement.classList.add('anim-done');
        hlLines.forEach((el) => el.classList.remove('ent'));
      }

      const nextChapter = getChapterForProgress(p);
      if (nextChapter !== heroChapterRef.current) {
        heroChapterRef.current = nextChapter;
        setHeroChapterIdx(nextChapter);
      }

      if (frameBarRef.current) {
        frameBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (frameReadoutRef.current) {
        const frameNum = Math.min(HERO_FRAME_COUNT, Math.max(1, Math.round(p * (HERO_FRAME_COUNT - 1)) + 1));
        frameReadoutRef.current.textContent = `FRAME ${String(frameNum).padStart(3, '0')} / ${HERO_FRAME_COUNT}`;
      }
      if (scrollCueRef.current) {
        scrollCueRef.current.textContent =
          p >= 0.96 ? 'ASSEMBLY COMPLETE · CONTINUE ↓' : 'SCROLL TO ASSEMBLE ↓';
      }

      const exitRatio = exitDist > 0 ? clamp((y - scrubDist) / exitDist, 0, 1.35) : 0;
      const e = 1.05 - exitRatio * 1.25;
      const ee = e > 0.12 ? e : -0.03 + 0.15 * Math.exp((e - 0.12) / 0.15);
      horizon(ee, 1 - ease(clamp((-0.12 - e) / 0.4)));
      heroEl.style.visibility = stickyMode && e < -0.06 ? 'hidden' : '';

      const k = clamp((0.95 - e) / 0.42);
      if (copyEl) {
        copyEl.style.opacity = (1 - k).toFixed(3);
        copyEl.style.transform = stickyMode
          ? `translate3d(0,${(-k * 5).toFixed(2)}vh,0)`
          : '';
      }
      if (!entering && !reducedMotion && k > 0 && heroChapterRef.current === 0) {
        const j =
          k < 1
            ? ((Math.floor(k * 16) * 9301 + 49297) % 233280) / 233280 - 0.5
            : 0;
        hlLines.forEach((el, i) => {
          const o = j * (i % 2 ? -1 : 1) * 0.09;
          el.style.transform = `translateX(${o.toFixed(3)}em)`;
          el.style.textShadow = `${(-o * 1.6).toFixed(3)}em 0 0 rgba(47,99,255,${(0.7 * k + 0.15).toFixed(2)}),${(o * 0.8).toFixed(3)}em 0 0 rgba(17,17,17,.25)`;
          el.style.clipPath = `inset(0 ${(k * k * 100).toFixed(1)}% 0 0)`;
        });
      }
      setStageOpacity(Number((1 - clamp(exitRatio * 0.85)).toFixed(3)));
      hfNav.forEach((el) => {
        el.style.opacity = (1 - clamp((0.85 - e) / 0.4)).toFixed(3);
      });
    };

    let cur = 0;
    let seeking = false;
    const onSeeking = () => {
      seeking = true;
    };
    const onSeeked = () => {
      seeking = false;
    };
    videoEl?.addEventListener('seeking', onSeeking);
    videoEl?.addEventListener('seeked', onSeeked);

    const scrub = (y) => {
      const local = y - trackTop;
      const q = clamp(local / (A * vh));
      const dur = videoEl?.duration || 4.0;
      const target = q * Math.max(0.1, dur - 1 / 48);
      cur += (target - cur) * 0.2;
      if (
        videoEl &&
        videoEl.readyState >= 1 &&
        !seeking &&
        Math.abs(videoEl.currentTime - cur) > 1 / 45
      ) {
        try {
          videoEl.currentTime = cur;
        } catch {
          // Ignore seek constraints while buffering
        }
      }
      sceneEl.style.setProperty('--ph', q >= 0.92 ? '1' : '0');
      const r = clamp((local - A * vh) / (B * vh));
      const pad = Math.min(64, vw * 0.05);
      const startX = pad;
      const endX = Math.min(startX, -(stripW - vw + pad));
      const tx = startX + r * (endX - startX);
      stripEl.style.transform = `translate3d(${tx}px,-50%,0)`;
      const giantTravel = Math.max(0, giantW - vw + pad * 2);
      giantEl.style.transform = `translate3d(${pad - r * giantTravel}px,0,0)`;
      for (const c of cards) {
        const left = c.getBoundingClientRect().left;
        const s = clamp((0.96 - left / vw) / 0.35, 0, 1.4) * 100;
        c.style.setProperty('--s', `${s.toFixed(2)}%`);
      }
    };

    // Entrance choreography
    let entTimer = null;
    if (reducedMotion) {
      document.documentElement.classList.add('anim-done');
      entering = false;
    } else {
      heroEl.querySelectorAll('.le-logo, .le-vnav a').forEach((el, i) => runFadeUp(el, i * 70, 700, 8));
      runFadeUp(heroEl.querySelector('.le-over'), 150, 700, 10);
      const lastGlitch = hlLines
        .map((el, i) => {
          const anim = runGlitch(el, 240 + i * 125);
          if (anim) anim.onfinish = () => el.classList.remove('ent');
          return anim;
        })
        .pop();
      if (lastGlitch?.finished) {
        lastGlitch.finished.then(() => {
          entering = false;
        });
      } else {
        entering = false;
      }
      runFadeUp(heroEl.querySelector('.le-lede'), 850);
      runFadeUp(heroEl.querySelector('.le-btns'), 980);
      entTimer = setTimeout(() => {
        document.documentElement.classList.add('anim-done');
        entering = false;
        hlLines.forEach((el) => el.classList.remove('ent'));
      }, 2800);
    }

    // Stats Section IntersectionObserver reveals
    const observers = [];
    if (!reducedMotion) {
      const numsList = [...rootEl.querySelectorAll('.le-stats .le-nums li')];
      numsList.forEach((li, i) => {
        const n = li.querySelector('.le-n');
        const fmt = n?.dataset.fmt;
        const suf = n?.dataset.suf || '';
        const to = Number(n?.dataset.to || 0);
        if (n && fmt !== 'raw') {
          n.textContent = formatMetric(0, fmt) + suf;
        }
        li.style.opacity = '0';
        const io = new IntersectionObserver(
          (entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            io.disconnect();
            li.style.opacity = '';
            runFadeUp(li, 0, 700, 12);
            runGlitch(n, 60);
            if (i > 0 && li.animate) {
              li.animate([{ '--hl': 0 }, { '--hl': 1 }], {
                duration: 900,
                delay: 60,
                easing: 'cubic-bezier(.7,0,.2,1)',
                fill: 'forwards',
              });
            }
            if (fmt && fmt !== 'raw' && n) {
              const d = 1400;
              const t0 = performance.now();
              const tick = (now) => {
                const k = clamp((now - t0) / d);
                const e = 1 - Math.pow(1 - k, 3);
                n.textContent = formatMetric(to * e, fmt) + suf;
                if (k < 1) requestAnimationFrame(tick);
              };
              requestAnimationFrame(tick);
            }
          },
          { threshold: 0, rootMargin: '0px 0px -15% 0px' }
        );
        io.observe(li);
        observers.push(io);
      });

      const phEl = rootEl.querySelector('.le-stats .le-ph');
      const introEl = rootEl.querySelector('.le-stats .le-intro');
      if (phEl && introEl) {
        phEl.style.opacity = '0';
        introEl.style.opacity = '0';
        const topIo = new IntersectionObserver(
          (entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            topIo.disconnect();
            phEl.style.opacity = '';
            introEl.style.opacity = '';
            phEl.animate?.([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
              duration: 1000,
              easing: 'cubic-bezier(.7,0,.2,1)',
              fill: 'both',
            });
            phEl.querySelector('img')?.animate?.([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], {
              duration: 1400,
              easing: 'cubic-bezier(.2,.7,.2,1)',
              fill: 'both',
            });
            runFadeUp(introEl, 220, 900);
          },
          { threshold: 0, rootMargin: '0px 0px -15% 0px' }
        );
        topIo.observe(phEl);
        observers.push(topIo);
      }

      const bigEl = rootEl.querySelector('.le-stats .le-big');
      const bigLines = [...rootEl.querySelectorAll('.le-stats .le-big .ln')];
      if (bigEl && bigLines.length) {
        bigLines.forEach((el) => {
          el.style.opacity = '0';
        });
        const bigIo = new IntersectionObserver(
          (entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            bigIo.disconnect();
            bigLines.forEach((el, idx) => {
              el.style.opacity = '';
              runGlitch(el, idx * 120);
            });
          },
          { threshold: 0, rootMargin: '0px 0px -15% 0px' }
        );
        bigIo.observe(bigEl);
        observers.push(bigIo);
      }
    }

    const statsEl = rootEl.querySelector('.le-stats');
    const statsPh = rootEl.querySelector('.le-stats .le-ph');
    const statsBigLines = [...rootEl.querySelectorAll('.le-stats .le-big .ln')];
    const statsNumsItems = [...rootEl.querySelectorAll('.le-stats .le-nums li')];

    const statsScroll = () => {
      if (reducedMotion || !statsEl || rootEl.classList.contains('m-port')) return;
      const rect = statsEl.getBoundingClientRect();
      const total = Math.max(1, statsEl.offsetHeight - vh * 0.4);
      const p = clamp((-rect.top + vh * 0.25) / total);

      if (statsPh) {
        statsPh.style.transform = `translate3d(0, ${(-p * 26).toFixed(1)}px, 0)`;
      }

      const activeLineIdx = Math.min(statsBigLines.length - 1, Math.floor(p * statsBigLines.length));
      statsBigLines.forEach((ln, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        const shiftX = dir * (p - 0.42) * 26;
        const shiftY = (idx - 1.5) * (p - 0.5) * -10;
        const isFocus = idx === activeLineIdx && p > 0.04 && p < 0.98;
        ln.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) scale(${isFocus ? 1.03 : 1})`;
        ln.style.color = isFocus ? '#2f63ff' : '#111111';
        ln.style.transition = 'color 0.25s ease';
      });

      statsNumsItems.forEach((li) => {
        const lr = li.getBoundingClientRect();
        const center = lr.top + lr.height / 2;
        const dist = Math.abs(center - vh * 0.52) / (vh * 0.46);
        const focus = clamp(1 - dist);
        const tx = (1 - focus) * 28;
        const sc = 0.9 + 0.12 * focus;
        li.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${sc.toFixed(3)})`;
        li.style.transformOrigin = '0 50%';
        li.style.opacity = (0.38 + 0.62 * focus).toFixed(3);
      });
    };

    let lastY = window.scrollY;
    let lastT = performance.now();
    let spd = 0;
    let rafId = 0;

    const frame = (now) => {
      const y = window.scrollY;
      const dt = Math.max(1, now - lastT);
      const inst = (Math.abs(y - lastY) / dt) * 1000 / 32;
      spd += (inst - spd) * 0.1;
      lastY = y;
      lastT = now;
      if (kmhEl) kmhEl.textContent = String(Math.min(99, Math.round(spd))).padStart(2, '0');
      heroScroll(y);
      statsScroll();
      scrub(y);
      rafId = requestAnimationFrame(frame);
    };

    window.addEventListener('resize', layout);
    document.fonts?.ready?.then(layout);
    layout();
    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (entTimer) clearTimeout(entTimer);
      window.removeEventListener('resize', layout);
      videoEl?.removeEventListener('seeking', onSeeking);
      videoEl?.removeEventListener('seeked', onSeeked);
      observers.forEach((o) => o.disconnect());
    };
  }, [reducedMotion]);

  const handleRfqSubmit = async (e) => {
    e.preventDefault();
    if (rfqSubmitting) return;
    setRfqSubmitting(true);
    setRfqStatus('');
    try {
      await apiService.createEnquiry({
        name: rfqName,
        company: rfqCompany,
        email: rfqEmail,
        phone: rfqPhone,
        message: rfqText,
        source: 'editorial-home-rfq',
      });
      setRfqStatus('Enquiry logged. Our Mumbai desk will respond shortly.');
      if (onNotify) onNotify('Enquiry logged. Our Mumbai sales desk will respond shortly.', 'success');
      setRfqName('');
      setRfqCompany('');
      setRfqEmail('');
      setRfqPhone('');
      setRfqText('');
    } catch {
      setRfqStatus('Unable to reach server right now. Please message us directly via WhatsApp or email.');
      if (onNotify) onNotify('Could not reach server. Please use WhatsApp or email sales@lotustubes.com.', 'danger');
    } finally {
      setRfqSubmitting(false);
    }
  };

  const scrollAnchor = (e, selector) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToHeroProgress = (targetProgress, instant = false) => {
    const targetY = clamp(targetProgress, 0, 1) * (scrubDistRef.current || 1);
    window.scrollTo({
      top: targetY,
      behavior: instant || reducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeChapter = HERO_CHAPTERS[heroChapterIdx] || HERO_CHAPTERS[0];

  return (
    <div className="le-root" ref={rootRef}>
      {/* SECTION 1: PINNED SCROLL-SCRUBBED VALVE ASSEMBLY HERO */}
      <div className="le-hwrap" ref={hwrapRef}>
        <section className="le-hero" id="top" ref={heroRef}>
          <div className="le-gwrap" ref={gwrapRef}>
            <HeroAssemblyCanvas
              progressRef={heroProgressRef}
              opacity={stageOpacity}
              reducedMotion={reducedMotion}
              onScrubToProgress={scrollToHeroProgress}
            />
          </div>

          <div className="le-hf" ref={hfRef}>
            <div className="le-copy" ref={copyRef}>
              <div
                key={activeChapter.id}
                className={heroChapterIdx > 0 && !reducedMotion ? 'le-chapter-swap' : ''}
              >
                <div className="le-hero-step le-mono">{activeChapter.step}</div>
                <p className={heroChapterIdx === 0 ? 'le-over ent' : 'le-over'}>{activeChapter.over}</p>
                <h1 className="le-hl">
                  {activeChapter.lines.map((line, idx) => (
                    <span key={idx} className={heroChapterIdx === 0 ? 'ln ent' : 'ln'}>
                      {line}
                    </span>
                  ))}
                </h1>
                <p className={heroChapterIdx === 0 ? 'le-lede ent' : 'le-lede'}>{activeChapter.lede}</p>
              </div>

              <div className="le-btns ent">
                <a
                  className="le-btn fill"
                  href="#catalogue"
                  onClick={(e) => scrollAnchor(e, '#catalogue')}
                >
                  Explore Catalogue
                </a>
                <button
                  type="button"
                  className="le-btn line"
                  onClick={() => onOpenEnquiry && onOpenEnquiry(null, 'Sanitary Stainless Steel RFQ')}
                >
                  Request Quote
                </button>
              </div>

              <div className="le-hero-hud" aria-label="Assembly scroll progress">
                <div className="le-hero-hud-meta le-mono">
                  <span ref={frameReadoutRef}>FRAME 001 / {HERO_FRAME_COUNT}</span>
                  <span ref={scrollCueRef}>SCROLL TO ASSEMBLE ↓</span>
                </div>
                <div className="le-hero-rail" aria-hidden="true">
                  <div className="le-hero-rail-fill" ref={frameBarRef} />
                </div>
                <div className="le-hero-chapters" role="tablist" aria-label="Assembly chapters">
                  {HERO_CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.id}
                      type="button"
                      role="tab"
                      aria-selected={heroChapterIdx === idx}
                      className={`le-hero-chap-btn le-mono ${heroChapterIdx === idx ? 'is-active' : ''} ${
                        idx < heroChapterIdx ? 'is-done' : ''
                      }`}
                      onClick={() => scrollToHeroProgress(chap.targetProgress)}
                    >
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span>{chap.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="le-hz" ref={hzRef} aria-hidden="true" />

      {/* SECTION 2: STICKY HERITAGE & GLITCHING METRIC COUNTERS */}
      <section className="le-stats" id="about" aria-label="Lotus Tubes Heritage and Specifications">
        <div className="le-pin">
          <div className="le-ph">
            <img
              src="/F.Assets/images/base/pharma-cleanroom-skid.jpg"
              alt="Cleanroom hygienic stainless steel piping skid"
            />
          </div>
          <h2 className="le-big">
            <span className="ln">We supply</span>
            <span className="ln">purity.</span>
            <span className="ln">We trace</span>
            <span className="ln">every heat.</span>
          </h2>
        </div>

        <div className="le-col">
          <div className="le-intro">
            <p>
              Established in 1989 in Girgaon, Mumbai as a division of Lotus Impex, Lotus Tubes supplies precision
              sanitary stainless steel components for pharmaceutical, biotechnology, dairy, food, brewery, and water
              purification lines.
            </p>
            <p>
              Every grade, wall thickness, surface finish (EP or MP), dimensional standard, and EN 10204 3.1 Material
              Test Certificate is verified and confirmed against each requirement.
            </p>
            <div className="le-links">
              <a
                href="/products"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/products');
                  }
                }}
              >
                Full Catalogue
              </a>
              <a
                href="/quality"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/quality');
                  }
                }}
              >
                Quality &amp; MTC
              </a>
            </div>
          </div>

          <ul className="le-nums">
            {STATS_ITEMS.map((item) => (
              <li key={item.label}>
                <span
                  className="le-n"
                  data-to={item.to}
                  data-fmt={item.fmt}
                  data-suf={item.suf || ''}
                >
                  {item.fmt === 'raw' ? item.display : `${item.to}${item.suf || ''}`}
                </span>
                <span className="le-c">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 3: SCROLL-SCRUBBED VIDEO & HORIZONTAL DISCIPLINES */}
      <ScrollScrubTrack
        trackRef={trackRef}
        sceneRef={sceneRef}
        videoRef={videoRef}
        giantRef={giantRef}
        stripRef={stripRef}
        kmhRef={kmhRef}
        onNavigate={onNavigate}
      />

      {/* SECTION 4: LOTUS GROUP EVOLUTION MOTION ENDING WITH LOTUS TUBES */}
      <GroupMotionSequence
        onExploreAll={() => document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })}
      />

      {/* SECTION 5: COMPLETE HARDWARE SHOWCASE (ALL PRODUCTS) */}
      <ShowcaseCatalogueSection onNavigate={onNavigate} onOpenEnquiry={onOpenEnquiry} />

      {/* SECTION 5: INTERACTIVE INDUSTRIES VERTICALS */}
      <IndustriesShowcaseSection onNavigate={onNavigate} />

      {/* SECTION 6: LEADERSHIP, MUMBAI HUB & DIRECT RFQ */}
      <section className="le-section" id="contact">
        <div className="le-container">
          <div className="le-sec-head">
            <div>
              <span className="le-kicker">05 · LEADERSHIP &amp; SOURCING DESK</span>
              <h2 className="le-sec-title">Mumbai Supply Hub</h2>
            </div>
            <p className="le-sec-sub">
              Direct engineering coordination from Girgaon, Mumbai — led by {LEADERSHIP.name} ({LEADERSHIP.title})
              and our dedicated product specialists.
            </p>
          </div>

          <div className="le-contact-grid">
            <div className="le-hub-card">
              <div className="le-hub-media">
                <img
                  src="/F.Assets/images/company/lotus-tubes-corporate-office.jpg"
                  alt="Lotus Tubes Mumbai office and distribution center"
                  loading="lazy"
                />
              </div>
              <div className="le-hub-body">
                <div className="le-mono" style={{ fontSize: '11px', color: '#2f63ff', letterSpacing: '0.08em' }}>
                  LOTUS TUBES · DIVISION OF LOTUS IMPEX
                </div>
                <h3
                  style={{
                    fontFamily: '"Anton", Impact, sans-serif',
                    fontSize: '28px',
                    textTransform: 'uppercase',
                    margin: '6px 0 8px',
                  }}
                >
                  {LEADERSHIP.name} &amp; Operations Desk
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: '#5d6270', marginBottom: '14px' }}>
                  {CONFIG.officeAddress}
                </p>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '13.5px', fontWeight: 600 }}>
                  <a href={`tel:${CONFIG.primaryPhoneRaw}`} style={{ textDecoration: 'underline' }}>
                    {CONFIG.primaryPhone}
                  </a>
                  <a href={`mailto:${CONFIG.primaryEmail}`} style={{ textDecoration: 'underline' }}>
                    {CONFIG.primaryEmail}
                  </a>
                </div>

                <div className="le-team-strip">
                  {[
                    { name: LEADERSHIP.name, role: LEADERSHIP.title, photo: LEADERSHIP.photo },
                    ...AI_TEAM_MEMBERS.map((m) => ({ name: m.name, role: m.department, photo: m.photo })),
                  ].map((person) => (
                    <div key={person.name} className="le-person-chip">
                      <img src={person.photo} alt={person.name} loading="lazy" />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '12.5px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {person.name}
                        </div>
                        <div className="le-mono" style={{ fontSize: '10px', color: '#6b6f78', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {person.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <form className="le-rfq-form" onSubmit={handleRfqSubmit}>
              <span className="le-kicker">DIRECT SPECIFICATION ENQUIRY</span>
              <h3
                style={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  fontSize: '34px',
                  textTransform: 'uppercase',
                  marginBottom: '18px',
                }}
              >
                Share Your Requirement
              </h3>

              <div className="le-input-grid">
                <input
                  type="text"
                  required
                  className="le-input"
                  value={rfqName}
                  onChange={(e) => setRfqName(e.target.value)}
                  placeholder="Your Name *"
                  aria-label="Your Name"
                />
                <input
                  type="text"
                  required
                  className="le-input"
                  value={rfqCompany}
                  onChange={(e) => setRfqCompany(e.target.value)}
                  placeholder="Company Name *"
                  aria-label="Company Name"
                />
              </div>

              <div className="le-input-grid">
                <input
                  type="email"
                  required
                  className="le-input"
                  value={rfqEmail}
                  onChange={(e) => setRfqEmail(e.target.value)}
                  placeholder="Business Email *"
                  aria-label="Business Email"
                />
                <input
                  type="tel"
                  required
                  className="le-input"
                  value={rfqPhone}
                  onChange={(e) => setRfqPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  aria-label="Phone or WhatsApp"
                />
              </div>

              <textarea
                rows={4}
                required
                className="le-input"
                style={{ marginBottom: '16px', resize: 'vertical' }}
                value={rfqText}
                onChange={(e) => setRfqText(e.target.value)}
                placeholder="Specify product, grade (SS 304 / SS 316L), OD/size, finish (EP / MP), and quantity..."
                aria-label="Technical requirement details"
              />

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button type="submit" className="le-btn fill" disabled={rfqSubmitting}>
                  {rfqSubmitting ? 'Submitting...' : 'Send Enquiry'}
                </button>
                <a
                  href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    rfqText || 'Hello Lotus Tubes, I would like to request a quotation for SS sanitary components.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="le-btn line"
                >
                  WhatsApp Desk ↗
                </a>
              </div>

              {rfqStatus && (
                <p className="le-mono" style={{ fontSize: '12px', color: '#2f63ff', marginTop: '14px' }}>
                  {rfqStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL FOOTER */}
      <footer className="le-footer">
        <div className="le-footer-grid">
          <div>
            <img
              src="/F.Assets/images/brand/final-logo.png"
              alt="Lotus Tubes"
              style={{ height: '34px', width: 'auto', background: '#fff', padding: '5px 10px', borderRadius: '6px', marginBottom: '14px' }}
            />
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'rgba(255,255,255,0.68)', maxWidth: '320px' }}>
              Lotus Tubes (a division of Lotus Impex) supplies SS 304 and SS 316L sanitary pipes, tubes, fittings, and
              hygienic valves from Mumbai, India.
            </p>
          </div>

          <div className="le-footer-col">
            <h4>Product Lines</h4>
            <ul>
              <li>
                <a href="/category/sanitary-pipes" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/category/sanitary-pipes'); } }}>
                  Sanitary Pipes &amp; Tubes
                </a>
              </li>
              <li>
                <a href="/category/sanitary-fittings" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/category/sanitary-fittings'); } }}>
                  Sanitary Pipe Fittings
                </a>
              </li>
              <li>
                <a href="/category/tri-clamp" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/category/tri-clamp'); } }}>
                  Tri-Clamp &amp; Unions
                </a>
              </li>
              <li>
                <a href="/category/manual-valves" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/category/manual-valves'); } }}>
                  Hygienic Process Valves
                </a>
              </li>
            </ul>
          </div>

          <div className="le-footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="/about" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/about'); } }}>
                  About Lotus Tubes
                </a>
              </li>
              <li>
                <a href="/industries" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/industries'); } }}>
                  Industries Served
                </a>
              </li>
              <li>
                <a href="/quality" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/quality'); } }}>
                  Quality &amp; Documentation
                </a>
              </li>
              <li>
                <a href="/quote" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/quote'); } }}>
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="le-footer-col">
            <h4>Legal &amp; Portal</h4>
            <ul>
              <li>
                <a href="/privacy-policy" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/privacy-policy'); } }}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-and-conditions" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/terms-and-conditions'); } }}>
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="/account" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/account'); } }}>
                  Customer Portal
                </a>
              </li>
              <li>
                <a href="/#login" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/#login'); } }}>
                  Staff Access
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="le-footer-bottom">
          <span>© 2026 Lotus Tubes (Lotus Impex). Mumbai, India.</span>
          <span>SS 304 / SS 316L · ASTM A270 · ASME BPE · EN 10204 3.1</span>
        </div>
      </footer>
    </div>
  );
};

export default EditorialHomeView;
