import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONFIG, INDUSTRIES } from '../data/siteData';
import { apiService } from '../services/api';

const HERO_BG_SLIDES = [
  {
    image: '/assets/images/hero/home-slide-1.jpg',
    alt: 'Lotus Tubes SS 316L Electropolished Sanitary Tubes Cleanroom'
  },
  {
    image: '/assets/images/hero/home-slide-2.jpg',
    alt: 'Precision CNC-Machined SS 316L Sanitary Butterfly and Diaphragm Valves'
  },
  {
    image: '/assets/images/hero/home-slide-3.jpg',
    alt: 'Biotechnology and Pharmaceutical Sterile Process Piping Skid'
  },
  {
    image: '/assets/images/hero/home-slide-4.jpg',
    alt: 'Automated Dairy and Beverage Stainless Steel Processing Plant'
  },
  {
    image: '/assets/images/hero/home-slide-5.jpg',
    alt: 'Orbital TIG Welding and Mirror Electropolishing of Sanitary Fittings'
  }
];

export const HomeView = ({ onOpenEnquiry, onNotify }) => {
  const { t, currentLang, localizePath } = useLanguage();

  const rawPhone = (CONFIG.primaryPhone || '+91 9867304316').replace(/\s+/g, '');
  const waNumber = (CONFIG.whatsapp || '919867304316').replace(/\D/g, '');
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    'Hello Lotus Tubes, I am interested in Stainless Steel Sanitary Pipes, Fittings, and Valves.'
  )}`;

  // Contact Form State for Home Page (Matched identically to Contact Us page with Email & WhatsApp Query Reply)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Quotation Request',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [submittedWaLink, setSubmittedWaLink] = useState(null);
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');

  const handleFormChange = (e) => {
    const { id, value } = e.target;
    const fieldKey = id.replace(/^home-contact-/, '');
    setFormData((prev) => ({ ...prev, [fieldKey]: value }));
    if (formErrors[fieldKey]) {
      setFormErrors((prev) => ({ ...prev, [fieldKey]: null }));
    }
    if (submitErrorMsg) setSubmitErrorMsg('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = 'Valid business email is required';
    }
    if (!formData.phone.trim() || formData.phone.length < 7) {
      errs.phone = 'Valid phone number is required';
    }
    if (!formData.message.trim() || formData.message.length < 5) {
      errs.message = 'Please provide your requirements (minimum 5 characters)';
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setIsSubmitting(true);
    setSubmitErrorMsg('');
    try {
      const res = await apiService.submitContact({ ...formData, language: currentLang });
      if (res?.success !== false) {
        const refCode = res?.data?.reference || '';
        setSubmittedRef(refCode);
        setSubmittedWaLink(
          res?.data?.whatsappDirectLink ||
            `https://wa.me/${waNumber}?text=${encodeURIComponent(
              `Hello Lotus Tubes, I submitted contact inquiry ${refCode ? `(${refCode}) ` : ''}regarding "${formData.subject}". Please assist.`
            )}`
        );
        setIsSubmitted(true);
        if (onNotify) {
          onNotify('Your message has been sent successfully. Confirmation sent via Email & WhatsApp.', 'success');
        }
      } else {
        throw new Error(res?.message || 'Server did not acknowledge message.');
      }
    } catch (err) {
      console.error('Home contact submission error:', err);
      const fallbackMsg = 'Could not submit message to server. Please contact our desk directly via WhatsApp (+91 9867304316) or email sales@lotustubes.com.';
      setSubmitErrorMsg(fallbackMsg);
      if (onNotify) {
        onNotify(fallbackMsg, 'danger');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Dynamic News & Social Posts from Super Admin Storage
  const [newsPosts, setNewsPosts] = useState([]);

  useEffect(() => {
    const loadNews = () => {
      try {
        const stored = localStorage.getItem('lotus_news_posts');
        if (stored) {
          const parsed = JSON.parse(stored);
          setNewsPosts(Array.isArray(parsed) ? parsed : []);
        } else {
          setNewsPosts([]);
        }
      } catch {
        setNewsPosts([]);
      }
    };

    loadNews();
    window.addEventListener('lotus-news-updated', loadNews);
    window.addEventListener('storage', loadNews);
    return () => {
      window.removeEventListener('lotus-news-updated', loadNews);
      window.removeEventListener('storage', loadNews);
    };
  }, []);

  // Latest single article updated/created most recently
  const latestNewsPost = React.useMemo(() => {
    if (!newsPosts.length) return null;
    const sorted = [...newsPosts].sort((a, b) => {
      const timeB = new Date(b.updatedAt || b.createdAt || b.date || 0).getTime() || 0;
      const timeA = new Date(a.updatedAt || a.createdAt || a.date || 0).getTime() || 0;
      return timeB - timeA;
    });
    return sorted[0];
  }, [newsPosts]);

  // 1. BEST SELLING PRODUCTS FOR THE INFINITE MARQUEE NEWS BANNER LINE
  const bestSellers = [
    {
      name: 'SS 316L Electro-Polished Pipes',
      cat: 'Sanitary Tubes',
      image: '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
      spec: 'ASTM A270 / BPE SF4 • Ra ≤ 0.38 µm',
      link: '/product/ss-316l-ep-pipe'
    },
    {
      name: 'Sanitary Butterfly Valves',
      cat: 'Sanitary Valves',
      image: '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg',
      spec: 'SS 316L • 4-Position Pull Handle',
      link: '/product/ss-sanitary-butterfly-valve'
    },
    {
      name: 'ASME BPE Clamped Ferrules',
      cat: 'Sanitary Fittings',
      image: '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-374.jpg',
      spec: 'Bio-Pharma High-Purity Tri-Clamp',
      link: '/product/ss-tri-clamp-ferrule'
    },
    {
      name: '3-Piece Sanitary Ball Valves',
      cat: 'Sanitary Valves',
      image: '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png',
      spec: 'Full Port Cavity-Filled PTFE Seat',
      link: '/product/ss-3-piece-ball-valve-tc-end'
    },
    {
      name: 'Aseptic Diaphragm Valves',
      cat: 'Sanitary Valves',
      image: '/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg',
      spec: 'Zero Dead-Leg Aseptic Forging',
      link: '/product/ss-316l-diaphragm-valve'
    },
    {
      name: '90° Sanitary Welded Elbows',
      cat: 'Sanitary Fittings',
      image: '/F.Assets/images/products/SS BUTWELDED ELBOW/TPM-136.jpg',
      spec: 'DIN 11850 / 3A • Polished Ra < 0.4 µm',
      link: '/product/ss-sanitary-90-bend'
    },
    {
      name: 'SMS Hygienic Unions',
      cat: 'Sanitary Fittings',
      image: '/F.Assets/images/products/ss sms union/TPM-378.jpg',
      spec: 'Complete 4-Piece SMS 1145 Union',
      link: '/product/ss-sms-union'
    },
    {
      name: 'In-Line Sight Glass TC End',
      cat: 'Tank Accessories',
      image: '/F.Assets/images/products/SS SLIGHT GLASS TC END/TPM-322.jpg',
      spec: '360° Borosilicate Inspection Glass',
      link: '/product/ss-sight-glass-tc-end'
    },
    {
      name: 'Rotary CIP Tank Spray Balls',
      cat: 'Tank Cleaning',
      image: '/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-310.jpg',
      spec: '360° Rotating Stainless Wash Head',
      link: '/product/ss-rotary-spray-ball'
    },
    {
      name: 'Food Grade EPDM Gaskets',
      cat: 'Sanitary Gasket',
<<<<<<< HEAD
      image: '/assets/images/products-studio/epdm-tri-clamp-gasket.png',
=======
      image: '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg',
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
      spec: 'FDA 21 CFR 177.2600 & USP Class VI',
      link: '/product/epdm-tri-clamp-gasket'
    },
    {
      name: 'Tank Bottom Flush Valves',
      cat: 'Sanitary Valves',
      image: '/F.Assets/images/products/SS FLUSH BOTTOM VALVE/TPM-246.jpg',
      spec: 'Zero Dead-Leg Flush Bottom Discharge',
      link: '/product/ss-sanitary-tank-bottom-valve'
    },
    {
      name: 'TC Wing Pipe Holding Clamps',
      cat: 'Data Cooling',
      image: '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-375.jpg',
      spec: 'High Torque Server Cooling Fastener',
      link: '/product/ss-tri-clamp-clamp'
    },
    {
      name: 'Sanitary Centrifugal Pumps',
      cat: 'Sanitary Pumps',
      image: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
      spec: 'Food & Dairy Grade Stainless Impeller',
      link: '/product/pneumatic-sanitary-butterfly-valve'
    }
  ];

  // 2. REAL PRODUCTS FOR "OUR PRODUCTS" (100% Verified Real Photos from /F.Assets/images/products/)
  const realProducts = [
    {
      name: 'Sanitary Butterfly Valve',
      category: 'Sanitary Valves',
      grade: 'SS 304 / SS 316L',
      standard: '3A / DIN / SMS',
      image: '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg',
      spec: 'Manual 4-Position Pull Handle, Tri-Clamp End, Silicone/EPDM FDA Seat',
      link: '/product/ss-sanitary-butterfly-valve'
    },
    {
      name: 'Sanitary 2-Piece Ball Valve',
      category: 'Sanitary Valves',
      grade: 'SS 316L',
      standard: 'Full Bore ISO 5211',
      image: '/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg',
      spec: 'Cavity-Filled Encapsulated PTFE Seats, Non-Retention Tri-Clamp Body',
      link: '/product/ss-3-piece-ball-valve-tc-end'
    },
    {
      name: 'Sanitary Diaphragm Valve',
      category: 'Sanitary Valves',
      grade: 'SS 316L Forged',
      standard: 'ASME BPE Bio-Pharma',
      image: '/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg',
      spec: 'Zero Dead-Leg Aseptic Casting, EPDM + Modified PTFE Compound Diaphragm',
      link: '/product/ss-316l-diaphragm-valve'
    },
    {
      name: '90° Sanitary Welded Elbow',
      category: 'Sanitary Fittings',
      grade: 'SS 304 / SS 316L',
      standard: 'DIN 11850 / 3A',
      image: '/F.Assets/images/products/SS BUTWELDED ELBOW/TPM-136.jpg',
      spec: 'Precision Butt-Weld Elbow, Internal Mechanical Polish Ra < 0.4 µm',
      link: '/product/ss-sanitary-90-bend'
    },
    {
      name: 'SS 316L Electro-Polished Pipe',
      category: 'Sanitary Tubes',
      grade: 'SS 316L (1.4404)',
      standard: 'ASTM A270 / BPE SF4',
      image: '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
      spec: 'Ultra-Clean Electropolished Inner Surface Ra ≤ 0.38 µm (15 µin)',
      link: '/product/ss-316l-ep-pipe'
    },
    {
      name: 'Sanitary In-Line Sight Glass TC End',
      category: 'Tank Accessories',
      grade: 'SS 316L & Borosilicate',
      standard: 'High Pressure 10 Bar',
      image: '/F.Assets/images/products/SS SLIGHT GLASS TC END/TPM-322.jpg',
      spec: '360° Visual Flow Inspection Cylinder, Stainless Protective Cage',
      link: '/product/ss-sight-glass-tc-end'
    },
    {
      name: 'Stainless Steel SMS Union Assembly',
      category: 'Sanitary Fittings',
      grade: 'SS 304 / SS 316L',
      standard: 'SMS 1145 Swedish Std',
      image: '/F.Assets/images/products/ss sms union/TPM-378.jpg',
      spec: 'Complete 4-Piece Hygienic Union (Nut, Welding Male, Liner, EPDM Seal)',
      link: '/product/ss-sms-union'
    },
    {
      name: 'SS Tri-Clamp Ferrule (Long & Short)',
      category: 'Tri-Clamp Fittings',
      grade: 'SS 304 / SS 316L',
      standard: 'BS 4825 Part 3 / 3A',
      image: '/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-394.jpg',
      spec: 'CNC Machined Orbital Weld Ferrule, Ra ≤ 0.38 µm Gasket Face',
      link: '/product/ss-tri-clamp-ferrule'
    },
    {
      name: '3-Piece Sanitary Ball Valve TC End',
      category: 'Sanitary Valves',
      grade: 'SS 316L Investment Cast',
      standard: '3A / ISO / BPE',
      image: '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png',
      spec: 'In-Line Serviceable Swing-Out Body, Direct Actuator ISO Mount Pad',
      link: '/product/ss-3-piece-ball-valve-tc-end'
    }
  ];

  // Hero 5-image slideshow (2-second interval) + scroll-linked transition
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [heroScrollY, setHeroScrollY] = useState(0);
  const [activeFlagshipIdx, setActiveFlagshipIdx] = useState(2);

  const flagshipAssemblies = [
    {
      slug: 'ss-3-piece-ball-valve-tc-end',
      badge: 'SS 316L / 304',
      catStd: 'VALVES • 3A / ISO 5211 PLATFORM',
      name: 'SS 3-Piece Ball Valve (TC End)',
      desc: 'Three-piece clamped sanitary ball valve with ISO mounting pad, PTFE cavity-filled seats.',
      image: '/assets/images/products images/SS 3PCS BALL VALVE TC END/TPM-370.jpg'
    },
    {
      slug: 'ss-sanitary-butterfly-valve',
      badge: 'SS 316L / 304',
      catStd: 'VALVES • 3A / DIN / SMS',
      name: 'SS Clamped & Pull-Handle Butterfly Valve',
      desc: 'High-cycle sanitary butterfly valve with 4-position pull or trigger handles and FDA seat.',
      image: '/assets/images/products images/SS BUTTERFLY VALVE/TPM-225.jpg'
    },
    {
      slug: 'ss-316l-ep-pipe',
      badge: 'SS 316L / 304',
      catStd: 'TUBES • ASTM A270 / ASME BPE',
      name: 'SS Electropolished (EP) Pipe',
      desc: 'High-purity SS 304 & SS 316L sanitary electropolished tubing for pharmaceutical WFI loops.',
      image: '/assets/images/products images/SS EP PIPE/TPM-10.jpg'
    },
    {
      slug: 'ss-316l-diaphragm-valve',
      badge: 'SS 316L / 304',
      catStd: 'VALVES • 3A / SMS / BPE',
      name: 'SS 316L Diaphragm Valve',
      desc: 'Forged SS 316L diaphragm valve with zero retention angle for sterile aseptic lines.',
      image: '/assets/images/products images/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg'
    },
    {
      slug: 'ss-sight-glass-tc-end',
      badge: 'SS 316L / 304',
      catStd: 'CLAMPS • 3A / BOROSILICATE',
      name: 'SS Sight Glass (TC End)',
      desc: '360-degree inline tubular sight glasses with Tri-Clamp ends for visual process flow.',
      image: '/assets/images/products images/SS SLIGHT GLASS TC END/TPM-322.jpg'
    }
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_BG_SLIDES.length);
    }, 2000);
    return () => clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setHeroScrollY(Math.min(window.scrollY || 0, 420));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const topThreeIndustries = INDUSTRIES.slice(0, 3);
  const mumbaiMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Shop+No+9+Jain+Bhavan+CHSL+Dr+Bhajekar+Ln+opp+to+11th+Lane+Charni+Road+East+Khetwadi+Girgaon+Mumbai+Maharashtra+400004';

  return (
    <div className="w-full bg-white text-slate-900 font-sans selection:bg-[#E93984] selection:text-white">
      {/* ========================================================
          1. HERO SECTION (5-IMAGE 2s SLIDESHOW WITH 30% BLUR + 2-DIV STICKY/SCROLL SHOWCASE)
          ======================================================== */}
      <section className="relative w-full py-8 lg:py-12 border-b border-slate-200/70 bg-slate-100 overflow-x-clip" id="hero">
        {/* 5-Image Background Slideshow (2s interval, 30% blur, fade + slide transitions) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {HERO_BG_SLIDES.map((slide, idx) => {
            const isActive = idx === heroSlideIdx;
            const isPrev = idx === (heroSlideIdx - 1 + HERO_BG_SLIDES.length) % HERO_BG_SLIDES.length;
            return (
              <div
                key={slide.image}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  isActive
                    ? 'opacity-100 translate-x-0 scale-105'
                    : isPrev
                    ? 'opacity-0 -translate-x-8 scale-105'
                    : 'opacity-0 translate-x-8 scale-105'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-full object-cover object-center"
                  style={{ filter: 'blur(6px)' }}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}
          {/* Soft Frosted Light-Blue Backdrop Overlay so both white cards pop cleanly */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-100/75 via-blue-50/70 to-slate-200/75 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* 1st Div (Left): Sticky + Scroll-Animated Lotus Tubes Building Card */}
            <div
              className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden p-3 sm:p-4 flex flex-col gap-3 transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform: `translate3d(0, ${Math.min(heroScrollY * 0.04, 16)}px, 0) scale(${1 - Math.min(heroScrollY * 0.00012, 0.02)})`
              }}
            >
              {/* Top-Left Borderless Logo (Minimal Whitespace) */}
              <div className="flex items-center justify-between px-1">
                <img
                  src="/banner-image-opt.png"
                  alt="Lotus Tubes"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E93984]">
                  Mumbai, India
                </span>
              </div>

              {/* Realistic Indian Commercial Building Photo with Lotus Tubes Branding */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <img
                  src="/assets/images/company/lotus-mumbai-building.jpg"
                  alt="Lotus Tubes Headquarters — Jain Bhavan CHSL, Dr Bhajekar Ln, Girgaon, Mumbai 400004"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
              </div>

              {/* Bottom Bar: Larger Logo + Clickable Girgaon, Mumbai Location Redirect */}
              <div className="pt-1 px-1 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <img
                  src="/banner-image-opt.png"
                  alt="Lotus Tubes Official Logo"
                  className="h-11 sm:h-12 w-auto object-contain shrink-0"
                />
                <div className="text-left sm:text-right">
                  <div className="text-xs sm:text-sm font-extrabold text-[#0C225E]">
                    Global Manufacturing &amp; Export Hub
                  </div>
                  <a
                    href={mumbaiMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start sm:justify-end gap-1 text-[10px] font-semibold text-[#E93984] hover:underline mt-0.5 leading-snug"
                    title="Open Girgaon, Mumbai Office on Google Maps"
                  >
                    <span>📍 Shop No. 9, Jain Bhavan CHSL, Dr Bhajekar Ln, Girgaon, Mumbai 400004 ↗</span>
                  </a>
                </div>
              </div>
            </div>

<<<<<<< HEAD
            {/* 2nd Div (Right): 3 Stacked Top Industries Cards (Scrolls smoothly alongside sticky 1st Div) */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {topThreeIndustries.map((ind, idx) => (
                <a
                  key={ind.id}
                  href={localizePath(`/industry/${ind.slug}`, currentLang)}
                  className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-slate-200/80 hover:border-[#E93984]/50 p-3 sm:p-4 transition-all duration-300 flex flex-col gap-3.5"
                >
                  <div className="w-full aspect-[16/8.5] rounded-2xl overflow-hidden bg-slate-100 relative">
                    <img
                      src={ind.image}
                      alt={ind.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>

                  <div className="px-2 pb-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-pink-50 text-[#E93984] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
                      0{idx + 1} • {ind.name}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0C225E] group-hover:text-[#E93984] transition-colors leading-snug">
                      {ind.name} Sanitary Solutions
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {ind.summary}
                    </p>
                  </div>
                </a>
              ))}
=======
            {/* Right Hero Visual — Real Studio Photograph */}
            <div className="lg:col-span-6 flex items-center justify-center relative">
              <div className="relative w-full max-w-[540px] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 backdrop-blur-sm group">
                <img
                  src="/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg"
                  alt="Lotus Tubes Stainless Steel Sanitary Pipes, Valves, and Fittings Studio Showcase"
                  className="w-full h-auto object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                  width="540"
                  height="450"
                  loading="eager"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 pointer-events-none" />
              </div>
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. INTERACTIVE 3D HARDWARE STAGE — FLAGSHIP SANITARY ASSEMBLIES
          ======================================================== */}
      <section
        className="relative w-full py-16 lg:py-24 bg-[#071A52] text-white overflow-hidden border-y border-white/10"
        id="flagship-assemblies"
        aria-label="Flagship Sanitary Assemblies Interactive 3D Hardware Stage"
      >
        {/* Atmospheric Industrial Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/images/hero/home-slide-2.jpg)' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061A5A]/90 via-[#081D5B]/85 to-[#05143F]/95 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#FC63A7] block mb-2">
              INTERACTIVE 3D HARDWARE STAGE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Flagship Sanitary Assemblies
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-300">
              Scroll or click through all 5 flagship assemblies from first to last before continuing down the page.
            </p>
          </div>

          {/* 3D Perspective Fanned Stage */}
          <div className="relative h-[430px] sm:h-[460px] flex items-center justify-center [perspective:1400px] select-none">
            {flagshipAssemblies.map((item, idx) => {
              const offset = idx - activeFlagshipIdx;
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const translateX = offset * 210;
              const translateZ = -absOffset * 110;
              const rotateY = offset * -14;
              const scale = isCenter ? 1.04 : Math.max(0.76, 1 - absOffset * 0.1);
              const opacity = absOffset > 2 ? 0 : isCenter ? 1 : Math.max(0.55, 1 - absOffset * 0.2);

              return (
                <div
                  key={item.slug}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveFlagshipIdx(idx);
                    } else {
                      const dest = localizePath(`/product/${item.slug}`, currentLang);
                      if (window.history && window.history.pushState) {
                        window.history.pushState({}, '', dest);
                        window.dispatchEvent(new PopStateEvent('popstate'));
                      } else {
                        window.location.href = dest;
                      }
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    zIndex: 30 - absOffset * 5,
                    opacity
                  }}
                  className={`absolute w-[270px] sm:w-[310px] rounded-3xl bg-white text-slate-900 p-4 sm:p-5 transition-all duration-500 ease-out cursor-pointer flex flex-col justify-between ${
                    isCenter
                      ? 'border-2 border-[#FC63A7] shadow-[0_0_45px_rgba(233,57,132,0.45)]'
                      : 'border border-slate-200/80 shadow-2xl hover:opacity-95'
                  }`}
                >
                  <div>
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#081D5B] text-white text-[10px] font-bold tracking-wider">
                        {item.badge}
                      </span>
                    </div>

                    <div className="w-full aspect-[4/3] rounded-2xl bg-slate-50 border border-slate-100 p-3 flex items-center justify-center overflow-hidden mb-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>

                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E93984] mb-1">
                      {item.catStd}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0C225E] leading-snug line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={localizePath(`/product/${item.slug}`, currentLang)}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-bold text-[#0C225E] hover:text-[#E93984] transition-colors inline-flex items-center gap-1"
                    >
                      <span>3D Inspect &amp; Specs</span>
                      <span>→</span>
                    </a>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenEnquiry && onOpenEnquiry(item.slug, item.name);
                      }}
                      className="px-3 py-1 rounded-full bg-pink-50 hover:bg-[#E93984] text-[#E93984] hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      💬 RFQ
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stage Navigation Dots & Prev/Next Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveFlagshipIdx((prev) => (prev - 1 + flagshipAssemblies.length) % flagshipAssemblies.length)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E93984] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous flagship assembly"
            >
              ‹
            </button>
            <div className="flex items-center gap-2">
              {flagshipAssemblies.map((item, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveFlagshipIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeFlagshipIdx ? 'w-7 bg-[#FC63A7]' : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                  aria-label={`Select ${item.name}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveFlagshipIdx((prev) => (prev + 1) % flagshipAssemblies.length)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E93984] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next flagship assembly"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. OUR PRODUCTS SECTION (REAL PRODUCTS & REAL PHOTOGRAPHS)
          ======================================================== */}
      <section className="w-full py-16 lg:py-24 bg-slate-50/60 border-b border-slate-200/60" id="our-products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block px-3 py-1 rounded-full bg-pink-100 text-[#E93984] text-xs font-bold uppercase tracking-wider mb-2">
              {t('our_products_badge', '★ Best Selling Products • Verified Studio Catalogue')}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C225E] tracking-tight">
              {t('our_products_title', 'Our Products')}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t('our_products_sub', 'Precision manufactured sanitary valves, tubes, and fittings in SS 304 & SS 316L with certified surface finishes (Electro Polished Ra ≤ 0.38 µm & Mechanical Polished).')}
            </p>
          </div>

          {/* 9 3D Flip Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {realProducts.map((prod, idx) => (
              <div
                key={idx}
                onClick={(e) => {
                  if (e.target.closest('a[href^="https://wa.me"]')) return;
                  const dest = localizePath(prod.link, currentLang);
                  if (window.history && window.history.pushState) {
                    window.history.pushState({}, '', dest);
                    window.dispatchEvent(new PopStateEvent('popstate'));
                  } else {
                    window.location.href = dest;
                  }
                }}
                className="group cursor-pointer h-[360px] sm:h-[380px] [perspective:1200px]"
              >
                <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* FRONT FACE: Clean Product Image & Name */}
                  <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
                    <div className="flex-1 w-full bg-slate-50/80 p-5 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="max-h-56 max-w-full object-contain"
                        loading="lazy"
                        width="320"
                        height="240"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0C225E] text-white text-[10px] font-bold tracking-wide shadow-sm">
                        Verified Stock
                      </span>
                    </div>

                    <div className="px-5 py-4 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-1">
                        {prod.name}
                      </h3>
                      <span className="text-xs font-bold text-[#E93984] shrink-0">Hover to Flip ↻</span>
                    </div>
                  </div>

                  {/* BACK FACE: Grades, Standards, Specs & View Specifications Button */}
                  <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl bg-gradient-to-br from-[#061A5A] via-[#0C225E] to-[#162C6E] text-white p-6 shadow-2xl border border-white/15 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E93984] text-white text-[10px] font-bold uppercase tracking-wider">
                          {prod.grade}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-sky-200 text-[10px] font-mono font-semibold">
                          {prod.standard}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-white leading-snug">
                        {prod.name}
                      </h3>

                      <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300">
                        {prod.category}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {prod.spec}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                      <a
                        href={localizePath(prod.link, currentLang)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] hover:from-[#D81B60] hover:to-[#E93984] text-white text-xs font-bold tracking-wide shadow-lg transition-all cursor-pointer"
                      >
                        <span>{t('btn_view_specs', 'View Specifications')}</span>
                        <span className="text-[10px]">↗</span>
                      </a>

                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Hello Lotus Tubes, I need pricing for ${prod.name} (${prod.grade}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                        title="Instant WhatsApp RFQ"
                      >
                        <span>💬 WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Complete Catalogue CTA */}
          <div className="mt-12 text-center">
            <a
              href={localizePath('/products', currentLang)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0C225E] hover:bg-[#071A52] text-white text-sm font-bold tracking-wide shadow-md transition-all hover:scale-[1.02]"
            >
              <span>{t('btn_explore_all_categories', 'View All Products (Browse All 11 Categories)')}</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. ABOUT US SECTION (ONLY ABOUT LOTUS TUBES)
          ======================================================== */}
      <section className="w-full py-16 lg:py-24 bg-white border-b border-slate-200/60" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0C225E] text-xs font-bold uppercase tracking-wider w-fit">
                {t('about_title', 'About Lotus Tubes')}
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0C225E] tracking-tight leading-tight">
                {t('about_heading', 'Dedicated Specialist in High-Purity Sanitary Stainless Steel')}
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Headquartered in Mumbai, Maharashtra, <strong>Lotus Tubes</strong> is an established supplier and stockist dedicated entirely to the stainless steel sanitary process industry. We supply precision-engineered Sanitary Pipes, Tubes, Pipe Fittings, Tri-Clamp Products, Gaskets, Manual Valves, and Tank Cleaning Components in stainless steel grades <strong>SS 304</strong> and <strong>SS 316L</strong>.
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our inventory is specifically curated for sterile, contamination-free fluid transfer across the pharmaceutical, biotechnology, dairy, brewing, food &amp; beverage, and high-tech data centre cooling sectors. Every product undergoes strict visual, dimensional, and Positive Material Identification (PMI) testing, accompanied by verified EN 10204 3.1 Mill Test Certificates.
              </p>

              {/* Core Strengths Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 pt-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#E93984]">1,000+</div>
                  <div className="text-xs font-bold text-[#0C225E] mt-0.5">Ready Stock Variants</div>
                  <div className="text-[11px] text-slate-500 mt-1">Available at our central Girgaon, Mumbai dispatch warehouse.</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#E93984]">EN 10204 3.1</div>
                  <div className="text-xs font-bold text-[#0C225E] mt-0.5">Certified Metallurgy</div>
                  <div className="text-[11px] text-slate-500 mt-1">100% heat-number traceable MTC with chemical &amp; physical test data.</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#E93984]">Ra ≤ 0.38 µm</div>
                  <div className="text-xs font-bold text-[#0C225E] mt-0.5">Electropolished Finish</div>
                  <div className="text-[11px] text-slate-500 mt-1">ASME BPE SF4 &amp; 3A compliant mirror-smooth hygienic surfaces.</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#E93984]">12 Countries</div>
                  <div className="text-xs font-bold text-[#0C225E] mt-0.5">Global Export Reach</div>
                  <div className="text-[11px] text-slate-500 mt-1">Seamless containerized export packaging and air-cargo logistics.</div>
                </div>
              </div>
            </div>

            {/* Right Visual — New Generated Lotus Tubes Facility & PMI Lab Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100 max-w-[460px]">
                <img
<<<<<<< HEAD
                  src="/assets/images/company/lotus-about-facility.jpg"
                  alt="Lotus Tubes Mumbai Sanitary Stainless Steel Warehouse & PMI Quality Lab"
=======
                  src="/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg"
                  alt="Lotus Tubes High Purity Sanitary Valves & Pipes Warehousing"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
                  className="w-full h-auto object-cover rounded-2xl"
                  width="460"
                  height="345"
                  loading="lazy"
                />
                <div className="p-4 bg-[#081D5B] text-white">
                  <div className="text-xs font-bold text-[#FC63A7] uppercase tracking-wider">Lotus Tubes Dispatch Guarantee</div>
                  <div className="text-sm font-semibold mt-1">Ready stock verification &amp; immediate quotation turnaround.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4B. INDUSTRIES WE SERVE SECTION (ALL 8 INDUSTRIES WITH VERIFIED IMAGES)
          ======================================================== */}
      <section className="w-full py-14 lg:py-20 bg-slate-50/70 border-b border-slate-200/60" id="industries-we-serve">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-pink-100 text-[#E93984] text-xs font-bold uppercase tracking-wider mb-2">
                {t('sec_industries_eyebrow', 'Industries We Serve')}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C225E] tracking-tight">
                {t('sec_industries_title', 'Trusted Across 8 Core Process Industries')}
              </h2>
            </div>
            <a
              href={localizePath('/industries', currentLang)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0C225E] hover:bg-[#142A68] text-white text-xs font-bold transition-colors shadow-sm w-fit"
            >
              <span>{t('btn_view_all_industries', 'Explore All Industries')}</span>
              <span>→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.id}
                href={localizePath(`/industry/${ind.slug}`, currentLang)}
                className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#E93984]/50 transition-all duration-300 flex flex-col"
              >
                <div className="w-full aspect-[16/10] overflow-hidden relative bg-slate-100">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-base shadow-sm">
                    {ind.icon}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#0C225E] group-hover:text-[#E93984] transition-colors leading-snug">
                      {ind.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {ind.summary}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-100 text-[11px] font-bold text-[#E93984] flex items-center justify-between">
                    <span>View Industry Specs</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. NEWS & SOCIAL ACTIVITIES SUBSECTION (LATEST 1 UPDATE ONLY)
          ======================================================== */}
      <section className="w-full py-16 lg:py-24 bg-slate-50/70 border-b border-slate-200/60" id="news-social">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-slate-200 gap-4">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-pink-100 text-[#E93984] text-xs font-bold uppercase tracking-wider mb-2">
                Latest Highlight &bull; Updates &amp; Corporate Announcements
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C225E] tracking-tight">
                {t('news_social_title', 'News and Social Activities')}
              </h2>
              <p className="mt-1 text-slate-600 text-sm">
                Showing the latest update from Lotus Tubes. Click Read More or View All to explore our complete archive.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={localizePath('/news', currentLang)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0C225E] hover:bg-[#142A68] text-white text-xs font-bold transition-colors shadow-sm"
              >
                <span>All News &amp; Activities ({newsPosts.length})</span>
                <span>→</span>
              </a>
              <a
                href="#crm/news-social"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#0C225E] transition-colors"
              >
                <span>⚙️ Admin Portal</span>
              </a>
            </div>
          </div>

          {/* Dynamic Content: Empty State or Single Latest Updated Article */}
          {!latestNewsPost ? (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-sm">
              <div className="w-16 h-16 rounded-full bg-pink-50 text-[#E93984] flex items-center justify-center text-3xl mx-auto mb-4">
                📰
              </div>
              <h3 className="text-lg font-bold text-[#0C225E] mb-2">
                Lotus Tubes News &amp; Social Activities Feed
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">
                Official press releases, exhibition updates, and company news published by the Lotus Tubes administration team will appear here.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={localizePath('/news', currentLang)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C225E] hover:bg-[#142A68] text-white text-xs font-bold transition-all shadow-sm"
                >
                  <span>Explore News &amp; Social Archive</span>
                  <span>→</span>
                </a>
                <a
                  href="#crm/news-social"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] hover:from-[#D81B60] hover:to-[#E93984] text-white text-xs font-bold transition-all shadow-md"
                >
                  <span>Add Article in Super Admin Dashboard</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12">
              {latestNewsPost.imageUrl && (
                <div className="lg:col-span-5 h-64 sm:h-72 lg:h-full min-h-[260px] overflow-hidden bg-slate-100 relative">
                  <img
                    src={latestNewsPost.imageUrl}
                    alt={latestNewsPost.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#E93984] text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                    ★ Latest Update
                  </span>
                </div>
              )}

              <div className={`${latestNewsPost.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'} p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6`}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-3 font-mono">
                    <span className="px-2.5 py-1 rounded-full bg-pink-50 text-[#E93984] font-bold text-[11px] uppercase">
                      {latestNewsPost.category || 'Company News'}
                    </span>
                    <span>
                      {latestNewsPost.date} {latestNewsPost.author ? `• By ${latestNewsPost.author}` : ''}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C225E] leading-snug mb-3">
                    {latestNewsPost.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-4">
                    {latestNewsPost.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={localizePath(`/news?article=${encodeURIComponent(latestNewsPost.id)}`, currentLang)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] hover:from-[#D81B60] hover:to-[#E93984] text-white text-xs sm:text-sm font-bold tracking-wide shadow-md transition-all cursor-pointer"
                    >
                      <span>Read More</span>
                      <span>→</span>
                    </a>

                    <a
                      href={localizePath('/news', currentLang)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-[#0C225E] text-slate-800 hover:text-white text-xs font-bold transition-all"
                    >
                      <span>View All News &amp; Social ({newsPosts.length})</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          6. CONTACT US / SUBMIT ENQUIRY RFQ SECTION (COMPACT SIZING)
          ======================================================== */}
      <section className="w-full py-10 lg:py-14 bg-white" id="contact">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-block px-3 py-1 rounded-full bg-pink-100 text-[#E93984] text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Instant Quotation &amp; Technical Support
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C225E] tracking-tight">
              {t('contact_form_title', 'Submit Enquiry / Request Quotation (RFQ)')}
            </h2>
            <p className="mt-1.5 text-slate-600 text-xs sm:text-sm leading-relaxed">
              Submit your required sizes, material grades (SS 304 / SS 316L), and bill of quantities for rapid price turnaround.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-8">
            {/* Left: Office Coordinates & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E93984] font-mono">
                    Mumbai Central Dispatch Hub
                  </span>
                  <h3 className="text-lg font-bold text-[#0C225E] mt-0.5">
                    Lotus Tubes Registered Desk
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    Shop No. 9, Jain Bhavan CHSL, Dr Bhajekar Lane, Khetwadi, Girgaon, Mumbai, Maharashtra 400004, India.
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Direct Phone:</span>
                    <a href={`tel:${rawPhone}`} className="font-bold text-[#0C225E] hover:text-[#E93984] font-mono">
                      {CONFIG.primaryPhone || '+91 9867304316'}
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Sales Email:</span>
                    <a href="mailto:sales@lotustubes.com" className="font-bold text-[#0C225E] hover:text-[#E93984]">
                      sales@lotustubes.com
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">GSTIN:</span>
                    <span className="font-bold text-slate-900 font-mono">
                      {CONFIG.gstin || '27AAFHC5384L1ZX'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Operating Hours:</span>
                    <span className="text-slate-700 font-medium">Mon – Sat: 9:30 AM – 7:00 PM IST</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <span>💬 Chat on WhatsApp Priority Desk</span>
                  </a>
                </div>

                <div className="pt-1 text-center">
                  <a
                    href={localizePath('/contact', currentLang)}
                    className="text-xs font-bold text-[#E93984] hover:underline"
                  >
                    Meet Our 5 Department Leads on Contact Page →
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Interactive Compact Enquiry / RFQ Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0C225E] mb-0.5">
                Send Us a Message
              </h3>
              <p className="text-[11px] text-slate-500 mb-4">
                Fill in your query below. You will immediately receive confirmation via Email &amp; WhatsApp while our team reviews your requirements.
              </p>

              {submitErrorMsg && !isSubmitted && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  ⚠️ {submitErrorMsg}
                </div>
              )}

              {isSubmitted ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold mx-auto mb-3">
                    ✓
                  </div>
                  <h4 className="text-lg font-extrabold text-emerald-900 mb-1">
                    Thank You for Contacting Us!
                  </h4>
                  {submittedRef && (
                    <div className="inline-block px-3 py-1 rounded-full bg-white border border-emerald-200 text-xs font-mono font-bold text-emerald-800 mb-3">
                      Query Ref: {submittedRef}
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed max-w-lg mx-auto mb-3">
                    Your query has been safely received by our sales and technical team. We have sent an automated acknowledgement confirmation to <strong>{formData.email}</strong> (Email) and <strong>{formData.phone}</strong> (WhatsApp).
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                    <a
                      href={submittedWaLink || waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      <span>💬 View / Follow Up on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setSubmittedRef(null);
                        setSubmittedWaLink(null);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          subject: 'Quotation Request',
                          message: ''
                        });
                      }}
                      className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="home-contact-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name <span className="text-[#E93984]">*</span>
                    </label>
                    <input
                      type="text"
                      id="home-contact-name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Your full name"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E93984]/20 transition-all ${
                        formErrors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-[#E93984]'
                      }`}
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-contact-email" className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address <span className="text-[#E93984]">*</span>
                      </label>
                      <input
                        type="email"
                        id="home-contact-email"
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="name@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E93984]/20 transition-all ${
                          formErrors.email ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-[#E93984]'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="text-[11px] text-red-500 mt-1">{formErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="home-contact-phone" className="block text-xs font-bold text-slate-700 mb-1">
                        Phone / WhatsApp Number <span className="text-[#E93984]">*</span>
                      </label>
                      <input
                        type="tel"
                        id="home-contact-phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        placeholder="+91 98673 04316"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E93984]/20 transition-all ${
                          formErrors.phone ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-[#E93984]'
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-[11px] text-red-500 mt-1">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="home-contact-subject" className="block text-xs font-bold text-slate-700 mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      id="home-contact-subject"
                      value={formData.subject}
                      onChange={handleFormChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#E93984] text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E93984]/20 transition-all"
                    >
                      <option value="Quotation Request">Product Quotation Request</option>
                      <option value="Technical Documentation">Technical Specification / MTC Query</option>
                      <option value="Export Inquiry">Export Sourcing Inquiry</option>
                      <option value="Vendor Registration">Vendor Registration / Supply Partner</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-contact-message" className="block text-xs font-bold text-slate-700 mb-1">
                      Requirements &amp; Quantities <span className="text-[#E93984]">*</span>
                    </label>
                    <textarea
                      id="home-contact-message"
                      rows="3"
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Specify product names, sizes (e.g. 1.5 inch TC bends), grades (SS 304 / SS 316L), quantities, and delivery destination..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E93984]/20 transition-all ${
                        formErrors.message ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-[#E93984]'
                      }`}
                    />
                    {formErrors.message && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] hover:from-[#D81B60] hover:to-[#E93984] text-white text-xs sm:text-sm font-bold tracking-wide uppercase shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Central Mumbai Logistics & Dispatch Card */}
          <div className="bg-gradient-to-r from-[#061A5A] to-[#0D225E] rounded-3xl p-8 sm:p-12 text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FC63A7]">
                  Mumbai Central Dispatch Desk
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Visit Our Office or Submit Your Requirements
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">
                  Shop No. 9, Jain Bhavan CHSL, Dr Bhajekar Lane, Khetwadi, Girgaon, Mumbai, Maharashtra 400004, India.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300 pt-2">
                  <span>Tel: <strong className="text-white font-mono">{CONFIG.primaryPhone || '+91 9867304316'}</strong></span>
                  <span>Email: <strong className="text-white">sales@lotustubes.com</strong></span>
                  <span>GSTIN: <strong className="text-white font-mono">{CONFIG.gstin || '27AAFHC5384L1ZX'}</strong></span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                <a
                  href={`tel:${rawPhone}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] hover:from-[#D81B60] hover:to-[#E93984] text-white text-xs font-bold tracking-wide uppercase transition-all shadow-md cursor-pointer"
                >
                  <span>📞 Call Sales Desk</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold tracking-wide uppercase transition-all shadow-md cursor-pointer"
                >
                  <span>💬 Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
