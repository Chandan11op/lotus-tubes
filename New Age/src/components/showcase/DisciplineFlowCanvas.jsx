import React, { useEffect, useRef, useState } from 'react';

// Frames 001–110 contain the complete pipe slide-in, center join, and metallic shine sweep
// in full crisp detail (frames 111+ have source video compression artifacts).
export const DISCIPLINE_FRAME_COUNT = 110;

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
 * Renders the crisp 110-frame sanitary pipe joining & metallic shine sequence across
 * the full background of the Disciplines section, gently zooming into the joined pipe
 * while revealing a large, transparent-background shining Lotus Tubes logo in the center.
 */
export const DisciplineFlowCanvas = ({
  progressRef,
  reducedMotion = false,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const logoStageRef = useRef(null);
  const imagesRef = useRef(new Array(DISCIPLINE_FRAME_COUNT).fill(null));
  const loadedRef = useRef(new Array(DISCIPLINE_FRAME_COUNT).fill(false));

  const [loadPct, setLoadPct] = useState(0);

  // Progressive preloader: Frame 0 & strategic keyframes first, then remaining frames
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

      // Seamless studio gradient matching the discipline frame background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, ch);
      bgGrad.addColorStop(0, '#f3f4f6');
      bgGrad.addColorStop(0.5, '#eaecef');
      bgGrad.addColorStop(1, '#e2e5e9');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cw, ch);

      // Slight crop to keep edges clean + full-width coverage centered on the pipe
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

      // Feather bottom-right corner mark cleanly into the studio backdrop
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
      gradCorner.addColorStop(0, 'rgba(232, 235, 239, 0.98)');
      gradCorner.addColorStop(0.5, 'rgba(232, 235, 239, 0.7)');
      gradCorner.addColorStop(1, 'rgba(232, 235, 239, 0)');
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

      // Gentle crisp zoom-in after pipes join (~56% -> 95%) without softening pixels
      const zoomNorm = smoothstep((currentProgress - 0.56) / 0.34);
      const zoomFactor = 1 + zoomNorm * 0.1;

      // Reveal large transparent-background Lotus Tubes logo in center once joined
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
      <canvas ref={canvasRef} className="le-disc-canvas" />

      {/* Centered Shining Lotus Tubes Logo (Transparent Background, Large & Sharp) */}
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

      {loadPct < 100 && (
        <div className="le-disc-preload le-mono" aria-hidden="true">
          LOADING FLOW · {loadPct}%
        </div>
      )}
    </div>
  );
};

export default DisciplineFlowCanvas;
