import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const DISCIPLINE_FRAME_COUNT = 110;

const STAGE_VIDEOS = [
  {
    src: '/assets/videos/heroes/page-about.mp4',
    label: '01 · MUMBAI HERITAGE',
  },
  {
    src: '/assets/videos/heroes/page-quality.mp4',
    label: '02 · HEAT TRACEABILITY',
  },
  {
    src: '/assets/videos/heroes/lotus-sanitary-flow.mp4',
    label: '03 · STERILE FLOW',
  },
  {
    src: '/assets/videos/heroes/cat-ba-ep-tubes-fittings.mp4',
    label: '04 · LOTUS TUBES LINE',
  },
  {
    src: '/assets/videos/heroes/cat-sanitary-tubes.mp4',
    label: '05 · SANITARY TUBES',
  },
  {
    src: '/assets/videos/heroes/cat-sanitary-fittings.mp4',
    label: '06 · ORBITAL FITTINGS',
  },
  {
    src: '/assets/videos/heroes/cat-sanitary-valves.mp4',
    label: '07 · HYGIENIC VALVES',
  },
  {
    src: '/assets/videos/heroes/cat-sanitary-tank-accessories.mp4',
    label: '08 · TANK & CIP SYSTEMS',
  },
];

const getFrameSrc = (index) => {
  const num = String(index + 1).padStart(3, '0');
  return `/assets/images/disicipline/ezgif-frame-${num}.jpg`;
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smoothstep = (x) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

/**
 * DisciplineFlowCanvas
 * Renders scroll-synced background videos that transition smoothly as the numbered
 * stages & discipline cards scroll, layered beneath the 110-frame sanitary pipe
 * joining sequence and the centered shining Lotus Tubes emblem.
 */
export const DisciplineFlowCanvas = ({
  progressRef,
  activeVideoIdx = 0,
  reducedMotion = false,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const logoStageRef = useRef(null);
  const imagesRef = useRef(new Array(DISCIPLINE_FRAME_COUNT).fill(null));
  const loadedRef = useRef(new Array(DISCIPLINE_FRAME_COUNT).fill(false));

  const [loadPct, setLoadPct] = useState(0);

  const safeVideoIdx = Math.min(STAGE_VIDEOS.length - 1, Math.max(0, activeVideoIdx));
  const activeVideo = STAGE_VIDEOS[safeVideoIdx] || STAGE_VIDEOS[0];

  // Progressive preloader
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    const loadOne = (idx) =>
      new Promise((resolve) => {
        if (cancelled || loadedRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) return;
          imagesRef.current[idx] = img;
          loadedRef.current[idx] = true;
          loadedCount += 1;
          if (loadedCount === 1 || loadedCount % 12 === 0 || loadedCount === DISCIPLINE_FRAME_COUNT) {
            setLoadPct(Math.round((loadedCount / DISCIPLINE_FRAME_COUNT) * 100));
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameSrc(idx);
      });

    const runPreload = async () => {
      await loadOne(0);

      const keyIndices = [];
      for (let i = 10; i < DISCIPLINE_FRAME_COUNT; i += 10) keyIndices.push(i);
      keyIndices.push(DISCIPLINE_FRAME_COUNT - 1);
      await Promise.all(keyIndices.map((idx) => loadOne(idx)));

      const remaining = [];
      for (let i = 1; i < DISCIPLINE_FRAME_COUNT; i += 1) {
        if (!loadedRef.current[i]) remaining.push(i);
      }

      const BATCH = 8;
      for (let i = 0; i < remaining.length; i += BATCH) {
        if (cancelled) break;
        await Promise.all(remaining.slice(i, i + BATCH).map((idx) => loadOne(idx)));
      }
    };

    runPreload();
    return () => {
      cancelled = true;
    };
  }, []);

  // 60fps Canvas Render Loop + Scroll-Driven Zoom & Centered Logo Reveal
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    let currentProgress = clamp(progressRef?.current ?? 0);
    let lastDrawnKey = '';
    let lastW = 0;
    let lastH = 0;
    let rafId = 0;

    const findBestLoadedIndex = (targetIdx) => {
      if (loadedRef.current[targetIdx]) return targetIdx;
      for (let offset = 1; offset < DISCIPLINE_FRAME_COUNT; offset += 1) {
        const back = targetIdx - offset;
        if (back >= 0 && loadedRef.current[back]) return back;
        const fwd = targetIdx + offset;
        if (fwd < DISCIPLINE_FRAME_COUNT && loadedRef.current[fwd]) return fwd;
      }
      return -1;
    };

    const drawFrame = (idx, cw, ch, dpr, zoomFactor) => {
      const img = imagesRef.current[idx];
      if (!img || !img.naturalWidth) return false;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clean bright studio gradient so multiply blend reveals the moving video behind
      const bgGrad = ctx.createLinearGradient(0, 0, 0, ch);
      bgGrad.addColorStop(0, '#ffffff');
      bgGrad.addColorStop(0.5, '#f6f7fa');
      bgGrad.addColorStop(1, '#eef1f6');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cw, ch);

      const crop = 0.03;
      const sx = img.naturalWidth * crop * 0.5;
      const sy = img.naturalHeight * crop * 0.5;
      const sw = img.naturalWidth * (1 - crop);
      const sh = img.naturalHeight * (1 - crop);

      const baseScale = Math.max(cw / sw, (ch * 0.72) / sh);
      const scale = baseScale * zoomFactor;
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);

      const cornerRadius = Math.max(dw, dh) * 0.16;
      const cxCorner = dx + dw;
      const cyCorner = dy + dh;
      const gradCorner = ctx.createRadialGradient(
        cxCorner,
        cyCorner,
        cornerRadius * 0.14,
        cxCorner,
        cyCorner,
        cornerRadius
      );
      gradCorner.addColorStop(0, 'rgba(244, 246, 250, 0.98)');
      gradCorner.addColorStop(0.5, 'rgba(244, 246, 250, 0.7)');
      gradCorner.addColorStop(1, 'rgba(244, 246, 250, 0)');
      ctx.fillStyle = gradCorner;
      ctx.fillRect(cxCorner - cornerRadius, cyCorner - cornerRadius, cornerRadius, cornerRadius);

      return true;
    };

    const tick = () => {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const targetProgress = clamp(progressRef?.current ?? 0);
      if (reducedMotion) {
        currentProgress = targetProgress;
      } else {
        currentProgress += (targetProgress - currentProgress) * 0.2;
        if (Math.abs(targetProgress - currentProgress) < 0.0005) {
          currentProgress = targetProgress;
        }
      }

      const zoomNorm = smoothstep((currentProgress - 0.56) / 0.34);
      const zoomFactor = 1 + zoomNorm * 0.1;

      const logoReveal = smoothstep((currentProgress - 0.58) / 0.16);
      if (logoStageRef.current) {
        const logoScale = 0.88 + logoReveal * 0.12;
        logoStageRef.current.style.opacity = logoReveal.toFixed(3);
        logoStageRef.current.style.transform = `translate(-50%, -50%) scale(${logoScale.toFixed(4)})`;
        logoStageRef.current.classList.toggle('is-shining', logoReveal > 0.15);
      }

      if (cw > 0 && ch > 0) {
        const resized = cw !== lastW || ch !== lastH;
        if (resized) {
          canvas.width = Math.round(cw * dpr);
          canvas.height = Math.round(ch * dpr);
          lastW = cw;
          lastH = ch;
        }

        const desiredIdx = Math.round(currentProgress * (DISCIPLINE_FRAME_COUNT - 1));
        const bestIdx = findBestLoadedIndex(desiredIdx);
        const drawKey = `${bestIdx}_${zoomFactor.toFixed(3)}`;

        if (bestIdx !== -1 && (drawKey !== lastDrawnKey || resized)) {
          if (drawFrame(bestIdx, cw, ch, dpr, zoomFactor)) {
            lastDrawnKey = drawKey;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [progressRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="le-disc-bg"
      role="img"
      aria-label="Stainless steel sanitary pipe joining animation with Lotus Tubes emblem"
    >
      {/* Scroll-Synced Background Video Layer (Crossfades as numbers & cards scroll) */}
      <div className="le-disc-video-layer" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.video
            key={activeVideo.src}
            src={activeVideo.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 0.42 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="le-disc-video"
          />
        </AnimatePresence>
        <div className="le-disc-video-wash" />
      </div>

      {/* Pipe Joining Canvas blended smoothly over video backdrop */}
      <canvas ref={canvasRef} className="le-disc-canvas is-blended" />

      {/* Centered Shining Lotus Tubes Logo */}
      <div
        ref={logoStageRef}
        className="le-disc-logo-stage"
        aria-hidden="true"
      >
        <div className="le-disc-logo-plate">
          <img
            src="/F.Assets/images/brand/final-logo.png"
            alt="Lotus Tubes"
            className="le-disc-logo-img"
          />
          <div className="le-disc-logo-shine" />
        </div>
      </div>

      <div className="le-disc-reel-badge le-mono" aria-hidden="true">
        <span className="le-disc-reel-dot" />
        <span>{activeVideo.label}</span>
      </div>

      {loadPct < 100 && (
        <div className="le-disc-preload le-mono" aria-hidden="true">
          LOADING FLOW · {loadPct}%
        </div>
      )}
    </div>
  );
};

export default DisciplineFlowCanvas;
