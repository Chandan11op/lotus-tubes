import React, { useEffect, useRef, useState } from 'react';

export const HERO_FRAME_COUNT = 150;

const getFrameSrc = (index) => {
  const num = String(index + 1).padStart(3, '0');
  return `/assets/images/hero/ezgif-frame-${num}.jpg`;
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * HeroAssemblyCanvas
 * Renders the 150-frame 3-piece sanitary Tri-Clamp ball valve assembly sequence
 * synchronized with scroll progress, with smooth frame easing, nearest-frame
 * preload fallback, subtle cursor parallax, and horizontal drag-to-scrub.
 */
export const HeroAssemblyCanvas = ({
  progressRef,
  opacity = 1,
  reducedMotion = false,
  onScrubToProgress,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const stageTiltRef = useRef(null);
  const imagesRef = useRef(new Array(HERO_FRAME_COUNT).fill(null));
  const loadedRef = useRef(new Array(HERO_FRAME_COUNT).fill(false));
  const cursorTargetRef = useRef({ x: 0, y: 0, active: false });
  const cursorCurrentRef = useRef({ x: 0, y: 0 });
  const dragStateRef = useRef({ dragging: false, startX: 0, startProgress: 0 });

  const [loadPct, setLoadPct] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Progressive preloader: Frame 0 first, then keyframes, then remaining frames in batches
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
        if (idx === 0) img.fetchPriority = 'high';
        img.onload = () => {
          if (cancelled) return;
          imagesRef.current[idx] = img;
          loadedRef.current[idx] = true;
          loadedCount += 1;
          if (loadedCount === 1 || loadedCount % 15 === 0 || loadedCount === HERO_FRAME_COUNT) {
            setLoadPct(Math.round((loadedCount / HERO_FRAME_COUNT) * 100));
          }
          resolve();
        };
        img.onerror = () => {
          resolve();
        };
        img.src = getFrameSrc(idx);
      });

    const runPreload = async () => {
      // 1. First frame immediately
      await loadOne(0);

      // 2. Strategic keyframes across the 150-frame assembly so fast scrubs always hit sharp frames
      const keyIndices = [];
      for (let i = 10; i < HERO_FRAME_COUNT; i += 10) keyIndices.push(i);
      keyIndices.push(HERO_FRAME_COUNT - 1);
      await Promise.all(keyIndices.map((idx) => loadOne(idx)));

      // 3. Remaining frames in batches of 8
      const remaining = [];
      for (let i = 1; i < HERO_FRAME_COUNT; i += 1) {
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

  // Main 60fps Canvas Render Loop + Cursor Micro-Parallax
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    let currentFrame = clamp(progressRef?.current ?? 0) * (HERO_FRAME_COUNT - 1);
    let lastDrawnIdx = -1;
    let lastW = 0;
    let lastH = 0;
    let rafId = 0;

    const findBestLoadedIndex = (targetIdx) => {
      if (loadedRef.current[targetIdx]) return targetIdx;
      for (let offset = 1; offset < HERO_FRAME_COUNT; offset += 1) {
        const back = targetIdx - offset;
        if (back >= 0 && loadedRef.current[back]) return back;
        const fwd = targetIdx + offset;
        if (fwd < HERO_FRAME_COUNT && loadedRef.current[fwd]) return fwd;
      }
      return -1;
    };

    const drawFrame = (idx, cw, ch, dpr) => {
      const img = imagesRef.current[idx];
      if (!img || !img.naturalWidth) return false;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, cw, ch);

      // Fit 1280x720 frame cleanly with slight 2.5% crop to trim edge compression artifacts
      const crop = 0.025;
      const sx = img.naturalWidth * crop * 0.5;
      const sy = img.naturalHeight * crop * 0.5;
      const sw = img.naturalWidth * (1 - crop);
      const sh = img.naturalHeight * (1 - crop);

      const scale = Math.min(cw / sw, ch / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);

      // Soft bottom-right corner feather to seamlessly melt any subtle corner mark into #ffffff
      const cornerRadius = Math.max(dw, dh) * 0.14;
      const cxCorner = dx + dw;
      const cyCorner = dy + dh;
      const gradCorner = ctx.createRadialGradient(
        cxCorner,
        cyCorner,
        cornerRadius * 0.12,
        cxCorner,
        cyCorner,
        cornerRadius
      );
      gradCorner.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      gradCorner.addColorStop(0.5, 'rgba(255, 255, 255, 0.65)');
      gradCorner.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradCorner;
      ctx.fillRect(cxCorner - cornerRadius, cyCorner - cornerRadius, cornerRadius, cornerRadius);

      return true;
    };

    const tick = () => {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (cw > 0 && ch > 0) {
        const resized = cw !== lastW || ch !== lastH;
        if (resized) {
          canvas.width = Math.round(cw * dpr);
          canvas.height = Math.round(ch * dpr);
          lastW = cw;
          lastH = ch;
        }

        const targetProgress = clamp(progressRef?.current ?? 0);
        const targetFrame = targetProgress * (HERO_FRAME_COUNT - 1);

        if (reducedMotion) {
          currentFrame = targetFrame;
        } else {
          currentFrame += (targetFrame - currentFrame) * 0.22;
          if (Math.abs(targetFrame - currentFrame) < 0.02) {
            currentFrame = targetFrame;
          }
        }

        const desiredIdx = Math.round(currentFrame);
        const bestIdx = findBestLoadedIndex(desiredIdx);
        if (bestIdx !== -1 && (bestIdx !== lastDrawnIdx || resized)) {
          if (drawFrame(bestIdx, cw, ch, dpr)) {
            lastDrawnIdx = bestIdx;
          }
        }
      }

      // Smooth subtle cursor 3D tilt on stage wrapper
      if (!reducedMotion && stageTiltRef.current) {
        const ct = cursorTargetRef.current;
        const cc = cursorCurrentRef.current;
        const tx = ct.active ? ct.x : 0;
        const ty = ct.active ? ct.y : 0;
        cc.x += (tx - cc.x) * 0.09;
        cc.y += (ty - cc.y) * 0.09;
        const shiftX = (cc.x * 10).toFixed(2);
        const shiftY = (cc.y * 6).toFixed(2);
        const rotY = (cc.x * 1.4).toFixed(2);
        const rotX = (-cc.y * 1.1).toFixed(2);
        stageTiltRef.current.style.transform = `perspective(1200px) translate3d(${shiftX}px, ${shiftY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [progressRef, reducedMotion]);

  // Global mouse move listener for gentle stage parallax across the hero viewport
  useEffect(() => {
    if (reducedMotion) return undefined;

    const onPointerMove = (e) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      cursorTargetRef.current = {
        x: clamp((e.clientX / vw) * 2 - 1, -1, 1),
        y: clamp((e.clientY / vh) * 2 - 1, -1, 1),
        active: true,
      };
    };

    const onPointerLeave = () => {
      cursorTargetRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [reducedMotion]);

  // Optional horizontal drag-to-scrub directly on the product stage
  const handlePointerDown = (e) => {
    if (!onScrubToProgress || e.button !== 0) return;
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      startProgress: clamp(progressRef?.current ?? 0),
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.dragging || !onScrubToProgress) return;
    const width = Math.max(260, containerRef.current?.clientWidth || 600);
    const delta = (e.clientX - dragStateRef.current.startX) / (width * 0.75);
    const nextProgress = clamp(dragStateRef.current.startProgress + delta, 0, 1);
    onScrubToProgress(nextProgress, true);
  };

  const handlePointerUp = (e) => {
    if (!dragStateRef.current.dragging) return;
    dragStateRef.current.dragging = false;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div
      ref={containerRef}
      className={`le-assembly-stage ${isDragging ? 'is-dragging' : ''}`}
      style={{ opacity }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="img"
      aria-label="Interactive scroll-assembled 3-piece stainless steel sanitary Tri-Clamp ball valve"
    >
      <div className="le-assembly-glow" aria-hidden="true" />
      <div ref={stageTiltRef} className="le-assembly-tilt">
        <canvas ref={canvasRef} className="le-assembly-canvas" />
        <div className="le-assembly-feather" aria-hidden="true" />
      </div>

      {loadPct < 100 && (
        <div className="le-assembly-preload le-mono" aria-hidden="true">
          PRELOADING FRAMES · {loadPct}%
        </div>
      )}
    </div>
  );
};

export default HeroAssemblyCanvas;
