import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Building2, Droplets, Microscope, Award, ArrowUpRight } from 'lucide-react';

export interface JourneyMilestone {
  id: string;
  year: string;
  tag: string;
  title: string;
  description: string;
  specs: string[];
  icon: 'building' | 'droplets' | 'microscope' | 'award';
}

export interface JourneyTimelineProps {
  milestones?: JourneyMilestone[];
  className?: string;
}

const DEFAULT_MILESTONES: JourneyMilestone[] = [
  {
    id: '1989',
    year: '1989',
    tag: 'Family Origins • Girgaon, Mumbai',
    title: 'Establishment of Lotus Impex',
    description:
      'Founded by our family in Girgaon, Mumbai—the historic center of Indian metal trading—supplying quality stainless steel tubes, pipes, and raw materials to local pharmaceutical and processing plants.',
    specs: ['Girgaon Metal Hub', 'SS 304 / 316L'],
    icon: 'building',
  },
  {
    id: 'present',
    year: 'Present',
    tag: 'Next-Gen Leadership & Modern RFQ Desk',
    title: 'Continuing the Multi-Generational Legacy',
    description:
      'Managing Director Chirag Shah advances the family enterprise, uniting 35+ years of family trade relationships with modern digital quotation speed, rigorous MTC inspection, and direct WhatsApp sales support.',
    specs: ['EN 10204 3.1 MTC', '24–48h Dispatch', 'Global Export'],
    icon: 'award',
  },
];

const MilestoneIcon: React.FC<{ name: JourneyMilestone['icon']; active: boolean }> = ({
  name,
  active,
}) => {
  const cls = `w-4 h-4 transition-colors duration-300 ${
    active ? 'text-[#001B5E]' : 'text-slate-500'
  }`;
  switch (name) {
    case 'building':
      return <Building2 className={cls} strokeWidth={1.5} />;
    case 'droplets':
      return <Droplets className={cls} strokeWidth={1.5} />;
    case 'microscope':
      return <Microscope className={cls} strokeWidth={1.5} />;
    case 'award':
      return <Award className={cls} strokeWidth={1.5} />;
    default:
      return <Building2 className={cls} strokeWidth={1.5} />;
  }
};

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({
  milestones = DEFAULT_MILESTONES,
  className = '',
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Measure track container height reliably across fonts, images, and resizes
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateHeight = () => {
      const rect = el.getBoundingClientRect();
      setHeight(rect.height);
    };

    updateHeight();

    const ro = new ResizeObserver(() => {
      updateHeight();
    });
    ro.observe(el);
    window.addEventListener('resize', updateHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, [milestones.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 20%', 'end 70%'],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <section
      ref={containerRef}
      className={`relative w-full bg-gradient-to-b from-[#F7FAFF] via-[#FFFFFF] to-[#EEF4FF] py-20 sm:py-28 border-t border-slate-200/80 ${className}`}
      aria-labelledby="journey-heading"
    >
      {/* Subtle brushed-steel horizontal hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/80 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D1005E]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#001B5E] uppercase">
              EVOLUTION &amp; FAMILY HERITAGE
            </span>
          </div>

          <h2
            id="journey-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#001B5E] leading-[1.1]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            The Journey of Lotus Tubes
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Built on family values. Driven by engineering excellence since 1989.
          </p>
        </div>

        {/* Aceternity-Style Vertical Timeline Track & Milestones */}
        <div ref={trackRef} className="relative pb-10">
          {/* Vertical Metallic Pipe Track (Desktop & Mobile) */}
          <div
            style={{ height: `${height}px` }}
            className="absolute left-5 md:left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent via-slate-300/90 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)]"
            aria-hidden="true"
          >
            {/* Scroll-Tracking Brushed-Chrome / Cyan-Steel & Magenta Progress Beam */}
            <motion.div
              style={{
                height: heightTransform,
                opacity: opacityTransform,
              }}
              className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-b from-[#38BDF8] via-[#0284C7] to-[#D1005E] shadow-[0_0_12px_rgba(2,132,199,0.55)]"
            />
          </div>

          {/* Milestones */}
          <div className="space-y-14 sm:space-y-24">
            {milestones.map((item, idx) => {
              const isActive = idx <= activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <motion.div
                  key={item.id}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ once: false, amount: 0.45 }}
                  className="relative flex flex-col md:flex-row md:gap-10 pt-2"
                >
                  {/* Sticky Left Column: Precision Node + Sticky Year Label */}
                  <div className="sticky top-28 sm:top-32 z-20 flex items-center self-start md:w-64 lg:w-72 shrink-0 pl-12 md:pl-20 mb-4 md:mb-0">
                    {/* Precision Metallic Node/Ring on the Vertical Pipe */}
                    <div
                      className={`absolute left-0.5 md:left-3.5 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isCurrent
                          ? 'bg-white border-[#0284C7] shadow-[0_0_0_4px_rgba(2,132,199,0.16),0_4px_14px_rgba(0,27,94,0.14)] scale-110'
                          : isActive
                          ? 'bg-white border-[#001B5E]/30 shadow-sm'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div
                        className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
                          isCurrent
                            ? 'bg-gradient-to-br from-[#0284C7] to-[#D1005E] border-white'
                            : isActive
                            ? 'bg-[#001B5E] border-slate-200'
                            : 'bg-slate-300 border-slate-200'
                        }`}
                      />
                    </div>

                    {/* Year Typography (Transitions from muted slate to crisp high-contrast) */}
                    <div className="flex flex-col">
                      <span
                        className={`font-mono text-2xl sm:text-4xl font-bold tracking-tight transition-colors duration-300 ${
                          isCurrent
                            ? 'text-[#001B5E]'
                            : isActive
                            ? 'text-slate-700'
                            : 'text-slate-300'
                        }`}
                      >
                        {item.year}
                      </span>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider mt-0.5 transition-colors duration-300 ${
                          isCurrent ? 'text-[#D1005E]' : 'text-slate-400'
                        }`}
                      >
                        Stage 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Rich Brushed-Steel Milestone Card */}
                  <div className="flex-1 pl-12 md:pl-0">
                    <motion.article
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,27,94,0.05)] hover:shadow-[0_20px_48px_rgba(0,27,94,0.11)] hover:border-slate-300 transition-all duration-300 overflow-hidden"
                    >
                      {/* Subtle Metallic Top Specular Hairline */}
                      <div
                        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-400/50 to-transparent opacity-70"
                        aria-hidden="true"
                      />

                      {/* Hover Polished-Steel Diagonal Sheen */}
                      <div
                        className="pointer-events-none absolute -inset-full bg-gradient-to-r from-transparent via-sky-100/35 to-transparent rotate-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out"
                        aria-hidden="true"
                      />

                      <div className="relative z-10">
                        {/* Card Top Row: Icon + Monospace Tag */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="inline-flex items-center gap-2.5">
                            <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/90 flex items-center justify-center shadow-2xs">
                              <MilestoneIcon name={item.icon} active={isCurrent} />
                            </span>
                            <span className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                              {item.tag}
                            </span>
                          </div>

                          <ArrowUpRight
                            className="w-4 h-4 text-slate-300 group-hover:text-[#D1005E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                            strokeWidth={1.5}
                          />
                        </div>

                        {/* Milestone Title */}
                        <h3
                          className="text-xl sm:text-2xl font-extrabold text-[#001B5E] tracking-tight mb-3 group-hover:text-[#0B3196] transition-colors"
                          style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                          {item.title}
                        </h3>

                        {/* Milestone Description */}
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                          {item.description}
                        </p>

                        {/* Monospace Spec Badges */}
                        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                          {item.specs.map((spec) => (
                            <span
                              key={spec}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7FAFF] border border-slate-200/90 font-mono text-[11px] font-medium text-[#001B5E] group-hover:border-sky-200 transition-colors"
                            >
                              <span className="w-1 h-1 rounded-full bg-[#0284C7]" />
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
