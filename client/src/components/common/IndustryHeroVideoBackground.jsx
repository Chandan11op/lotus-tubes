import React, { useEffect, useRef } from 'react';

/**
 * IndustryHeroVideoBackground
 * Renders a 4.5-second seamless, muted looping background process animation
 * tailored to each industry (Pharma WFI, Dairy CIP, Beverage, Breweries, Water RO, Chemical, Biotech),
 * showing sanitary SS 316L pipe flow, Tri-Clamp junctions, and valve actuation behind the hero details.
 */
export const IndustryHeroVideoBackground = ({ industry, products = [] }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    const LOOP_MS = 4500; // 4.5-second seamless loop
    const start = performance.now();

    const slug = (industry?.slug || industry?.id || 'pharmaceutical').toLowerCase();
    const accent =
      slug.includes('pharma') || slug.includes('bio')
        ? '#FF2E8B'
        : slug.includes('dairy') || slug.includes('food')
        ? '#38BDF8'
        : slug.includes('brew')
        ? '#F59E0B'
        : slug.includes('water')
        ? '#22D3EE'
        : '#FF75B5';

    const drawFrame = (now) => {
      const progress = ((now - start) % LOOP_MS) / LOOP_MS;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Subtle engineering blueprint grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw 3 horizontal / manifold sanitary SS 316L pipe runs
      const pipeYs = [h * 0.28, h * 0.56, h * 0.80];
      pipeYs.forEach((py, idx) => {
        // Metallic pipe body
        const pipeGrad = ctx.createLinearGradient(0, py - 10, 0, py + 10);
        pipeGrad.addColorStop(0, 'rgba(148, 163, 184, 0.22)');
        pipeGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.42)');
        pipeGrad.addColorStop(1, 'rgba(100, 116, 139, 0.22)');
        ctx.fillStyle = pipeGrad;
        ctx.fillRect(0, py - 8, w, 16);

        // Tri-Clamp ferrule joints along pipe
        [0.2, 0.5, 0.8].forEach((pos) => {
          const jx = w * pos;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.fillRect(jx - 5, py - 14, 10, 28);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(jx - 5, py - 14, 10, 28);
        });

        // Sanitary flow pulses moving smoothly across the 4.5s loop
        const numPulses = 5;
        for (let p = 0; p < numPulses; p++) {
          const offset = (progress + p / numPulses + idx * 0.17) % 1;
          const px = offset * (w + 120) - 60;
          const pulseGrad = ctx.createRadialGradient(px, py, 2, px, py, 32);
          pulseGrad.addColorStop(0, accent);
          pulseGrad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = pulseGrad;
          ctx.beginPath();
          ctx.arc(px, py, 32, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Vertical riser manifold connecting pipes (showing valve actuation)
      const riserX = w * 0.72;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(riserX - 7, pipeYs[0], 14, pipeYs[2] - pipeYs[0]);

      // Animated Valve Actuator Ring at center junction
      const pulseScale = 1 + Math.sin(progress * Math.PI * 2) * 0.18;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(riserX, pipeYs[1], 24 * pulseScale, 0, Math.PI * 2);
      ctx.stroke();

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [industry?.slug, industry?.id]);

  const featuredImgs = products.slice(0, 3).map((p) => p.image).filter(Boolean);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* 4.5s Ken Burns Looping Industry Background */}
      <img
        src={industry?.image || '/assets/structure-images/hero-industries-collage.jpg'}
        alt=""
        className="w-full h-full object-cover opacity-35"
        style={{
          animation: 'industryKenBurns 4.5s ease-in-out infinite alternate',
        }}
      />

      {/* Royal Blue & Magenta Gradient Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(0, 27, 94, 0.90) 0%, rgba(11, 49, 150, 0.80) 60%, rgba(138, 0, 66, 0.78) 100%)',
        }}
      />

      {/* Live 4.5s Sanitary Flow & Valve Process Canvas */}
      <canvas
        ref={canvasRef}
        width={1280}
        height={520}
        className="absolute inset-0 w-full h-full object-cover opacity-85"
      />

      {/* Subtle Floating Product Silhouettes Showing Components Used in This Industry */}
      {featuredImgs.length > 0 && (
        <div className="hidden lg:flex absolute right-8 bottom-8 gap-3 opacity-80">
          {featuredImgs.map((src, i) => (
            <div
              key={i}
              className="w-20 h-20 rounded-2xl bg-white/95 p-2 shadow-xl border border-white/40 flex items-center justify-center relative overflow-hidden"
              style={{
                animation: `industryFloat 4.5s ease-in-out ${i * 0.6}s infinite alternate`,
              }}
            >
              <img src={src} alt="" className="w-full h-full object-contain" />
              <img
                src="/assets/transparent.png"
                alt=""
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 opacity-20"
              />
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes industryKenBurns {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          100% { transform: scale(1.08) translate3d(-1.5%, -1%, 0); }
        }
        @keyframes industryFloat {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
};

export default IndustryHeroVideoBackground;
