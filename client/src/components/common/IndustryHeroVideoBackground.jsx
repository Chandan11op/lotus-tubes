import React, { useEffect, useMemo, useState } from 'react';

/**
 * IndustryHeroVideoBackground
 * Cinematic 4.5-second looping photorealistic background for each Industry hero:
 * Smoothly crossfades and pans/zooms across real industry & application photography
 * without any synthetic canvas lines or moving balls.
 */
export const IndustryHeroVideoBackground = ({ industry, products = [] }) => {
  const slides = useMemo(() => {
    const list = [];
    if (industry?.image) list.push(industry.image);
    // Add matching product photos on white/studio stages or secondary industry photos
    products.slice(0, 3).forEach((p) => {
      if (p?.image && !list.includes(p.image)) {
        list.push(p.image);
      }
    });
    if (list.length === 0) {
      list.push('/F.Assets/images/structure/hero-industries-collage.jpg');
    }
    return list;
  }, [industry?.image, products]);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {slides.map((src, idx) => {
        const isCurrent = idx === activeSlide;
        const isPrimaryIndustry = idx === 0;
        return (
          <div
            key={`${src}-${idx}`}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: isCurrent ? (isPrimaryIndustry ? 0.45 : 0.28) : 0,
            }}
          >
            <img
              src={src}
              alt=""
              className={`w-full h-full ${isPrimaryIndustry ? 'object-cover' : 'object-contain p-12 opacity-80'}`}
              style={{
                animation: isCurrent
                  ? 'industryCinemaPan 4.5s ease-in-out infinite alternate'
                  : 'none',
              }}
            />
          </div>
        );
      })}

      {/* Deep Royal Blue & Magenta Architectural Scrim for Crisp Text Legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(0, 27, 94, 0.90) 0%, rgba(11, 49, 150, 0.78) 55%, rgba(138, 0, 66, 0.72) 100%)',
        }}
      />

      <style>{`
        @keyframes industryCinemaPan {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          100% { transform: scale(1.09) translate3d(-1.5%, -1%, 0); }
        }
      `}</style>
    </div>
  );
};

export default IndustryHeroVideoBackground;
