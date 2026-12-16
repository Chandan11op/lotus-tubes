/* ==========================================================================
   DESIGN 01: INDUSTRIAL LUXURY (VFX EDITION) — CONTROLLER
   Preloader + Magnetic Cursor + Lenis + GSAP ScrollTrigger + Storytelling
   ========================================================================== */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VERIFIED_PRODUCTS = [
    { id: 'ss-316l-ep-pipe', sku: 'LT-PIP-316L-EP', name: 'SS 316L Electro Polished (EP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 316L', finish: 'EP (Ra ≤ 0.38 µm)', standard: 'ASTM A270 / A269', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EP PIPE/TPM-10.jpg', summary: 'Mirror-grade electropolished tubing for WFI loops, sterile liquid transfer, and biotech fermenter lines.' },
    { id: 'ss-304-ep-pipe', sku: 'LT-PIP-304-EP', name: 'SS 304 Electro Polished (EP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 304', finish: 'EP (Ra ≤ 0.4 µm)', standard: 'ASTM A270 / 3-A', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EP PIPE/TPM-12.jpg', summary: 'Smooth internal electropolished bore engineered for dairy pasteurization, brewery cellars, and CIP loops.' },
    { id: 'ss-316l-mp-pipe', sku: 'LT-PIP-316L-MP', name: 'SS 316L Mechanical Polished (MP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 316L', finish: 'MP (Ra ≤ 0.8 µm)', standard: 'ASTM A270', sizes: '3/4" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TPM-1.jpg', summary: '320/400 grit mechanically polished SS 316L pipe for hygienic process transfer.' },
    { id: 'ss-304-seamless-tube', sku: 'LT-TUB-304-SMLS', name: 'SS 304 Seamless Sanitary Tube', category: 'Sanitary Pipes & Tubes', grade: 'SS 304', finish: 'Bright Annealed / MP', standard: 'ASTM A269 / A270', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS ROUND POLISH PIPE/TPM-57.jpg', summary: 'Seamless cold-drawn sanitary tubing with uniform wall thickness.' },
    { id: 'ss-sanitary-90-bend', sku: 'LT-FIT-90B', name: 'SS Sanitary 90° Long Bend', category: 'Sanitary Pipe Fittings', grade: 'SS 304 / 316L', finish: 'EP / MP Polish', standard: '3-A / DIN / SMS', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS LONG BEND/TPM-100.jpg', summary: 'Mandrel-formed 90-degree hygienic bend with smooth internal radius.' },
    { id: 'ss-sanitary-equal-tee', sku: 'LT-FIT-EQT', name: 'SS Sanitary Equal Tee', category: 'Sanitary Pipe Fittings', grade: 'SS 304 / 316L', finish: 'Sanitary Polish', standard: 'ASTM A270 / 3-A', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EQUAL TEE/TPM-103.jpg', summary: 'Extruded sanitary equal tee for orbital or manual TIG welding.' },
    { id: 'ss-sanitary-cross-tee', sku: 'LT-FIT-CRS', name: 'SS Sanitary 4-Way Cross Tee', category: 'Sanitary Pipe Fittings', grade: 'SS 316L / 304', finish: 'Mirror / EP', standard: 'ASME BPE / 3-A', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SML CROSS TEE/TPM-153.jpg', summary: 'Four-way hygienic manifold cross fitting for compact process headers.' },
    { id: 'ss-sanitary-concentric-reducer', sku: 'LT-FIT-CRED', name: 'SS Sanitary Concentric Reducer', category: 'Sanitary Pipe Fittings', grade: 'SS 316L / 304', finish: 'EP / MP', standard: 'ASTM A270 / ASME BPE', sizes: '1"x0.5" – 4"x1.5"', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS CONCENTRIC REDUCER/TPM-121.jpg', summary: 'Laser-marked concentric line reducer for symmetric bore transitions.' },
    { id: 'ss-tri-clamp-ferrule', sku: 'LT-TC-FER', name: 'SS Tri-Clamp Ferrule (Long & Short)', category: 'Tri-Clamp & Unions', grade: 'SS 316L / 304', finish: 'CNC Machined', standard: 'BS 4825 / ASME BPE', sizes: '1/2" – 6" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-394.jpg', summary: 'Precision-faced weld ferrules for rapid tool-free Tri-Clamp assembly.' },
    { id: 'ss-tri-clamp-clamp', sku: 'LT-TC-CLP', name: 'SS Tri-Clamp Single-Pin Heavy Clamp', category: 'Tri-Clamp & Unions', grade: 'SS 304 / 316L', finish: 'Investment Cast', standard: '3-A / BS 4825', sizes: '1/2" – 6" TC', mtc: 'Batch Traceable', image: '../../client/public/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-396.jpg', summary: 'Hinged single-pin wing-nut clamp for uniform 360° gasket compression.' },
    { id: 'ss-sms-union', sku: 'LT-UNI-SMS', name: 'SS SMS Hygienic Union Complete', category: 'Tri-Clamp & Unions', grade: 'SS 316L / 304', finish: 'Machined Sanitary', standard: 'SMS 1145', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/ss sms union/TPM-378.jpg', summary: 'Complete four-part SMS union assembly with slotted nut and seal ring.' },
    { id: 'ss-pipe-holding-clamp', sku: 'LT-TC-PHC', name: 'SS Sanitary Pipe Holding Clamp', category: 'Tri-Clamp & Unions', grade: 'SS 304 / 316L', finish: 'Satin / Polished', standard: 'Skid Support', sizes: '1/2" – 4" OD', mtc: 'Material Verified', image: '../../client/public/assets/images/products images/PIPEHOLDING CLAMP/TPM-377.jpg', summary: 'Hinged stainless pipe hanger with welded support stem for cleanrooms.' },
    { id: 'ss-sanitary-butterfly-valve', sku: 'LT-VLV-BFV', name: 'SS Sanitary Butterfly Valve (TC End)', category: 'Sanitary Valves', grade: 'SS 316L / 304', finish: 'CNC Body / Silicone Seat', standard: '3-A / DIN / SMS', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS BUTTERFLY VALVE/TPM-225.jpg', summary: 'Multi-position pull-handle butterfly valve with Tri-Clamp ends.' },
    { id: 'ss-316l-diaphragm-valve', sku: 'LT-VLV-DIA', name: 'SS 316L Sanitary Diaphragm Valve', category: 'Sanitary Valves', grade: 'SS 316L', finish: 'Weir Aseptic Body', standard: 'ASME BPE / DIN', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg', summary: 'Zero-entrapment weir diaphragm valve with autoclavable handwheel and TC ends.' },
    { id: 'ss-3pc-ball-valve-tc', sku: 'LT-VLV-3PC', name: 'SS 3-Piece Sanitary Ball Valve (TC End)', category: 'Sanitary Valves', grade: 'SS 316L', finish: 'Full Bore / PTFE', standard: '3-A / BS 4825', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS 3PCS BALL VALVE TC END/TPM-370.jpg', summary: 'Three-piece swing-out body ball valve with locking lever handle.' },
    { id: 'pneumatic-sanitary-ball-valve', sku: 'LT-VLV-PNB', name: 'Pneumatic Actuated Sanitary Ball Valve', category: 'Sanitary Valves', grade: 'SS 316L', finish: 'SS Actuator + TC', standard: 'ISO 5211 / NAMUR', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS 3PCS BALL VALVE TC END/pneumatic-sanitary-ball-valve-tc.jpg', summary: 'Vertical stainless pneumatic actuator coupled with a 3-piece sanitary ball valve.' },
    { id: 'ss-sanitary-nrv', sku: 'LT-VLV-NRV', name: 'SS Sanitary Non-Return (Check) Valve', category: 'Sanitary Valves', grade: 'SS 316L / 304', finish: 'Spring Hygienic', standard: '3-A / DIN / SMS', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/ss nrv tc end/TPM-238 - Copy.jpg', summary: 'Spring-assisted sanitary check valve preventing backflow in CIP lines.' },
    { id: 'ss-sanitary-spray-ball', sku: 'LT-TNK-SPB', name: 'SS Sanitary Rotary CIP Spray Ball', category: 'Tank & Cleaning', grade: 'SS 316L', finish: '360° Slotted Head', standard: 'CIP Tank Cleaning', sizes: '3/4" – 2" Conn.', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SPRAY BALL VALVE/TPM-310.jpg', summary: 'Self-cleaning rotary spray ball for 360-degree CIP vessel coverage.' },
    { id: 'ss-inline-sight-glass', sku: 'LT-TNK-SGL', name: 'SS Sanitary In-Line Sight Glass (TC End)', category: 'Tank & Cleaning', grade: 'SS 316L', finish: '4-Bolt Caged Frame', standard: '3-A / Tri-Clamp', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SLIGHT GLASS TC END/TPM-324.jpg', summary: '360-degree borosilicate tubular sight glass with protective stainless cage.' }
  ];

  // 1. Preloader Curtain
  const preloader = document.getElementById('preloader');
  const preFill = document.getElementById('preloader-fill');
  const prePct = document.getElementById('preloader-pct');

  function runPreloader() {
    if (!preloader || reducedMotion) {
      preloader?.classList.add('is-done');
      initHeroMotion();
      return;
    }
    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + 25);
      if (preFill) preFill.style.width = `${pct}%`;
      if (prePct) prePct.textContent = `${pct}%`;
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add('is-done');
          initHeroMotion();
        }, 180);
      }
    }, 65);
  }

  function initHeroMotion() {
    if (reducedMotion || typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;
    gsap.from('.line-inner', { yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'power4.out' });
    gsap.from('.hero-stagger:not(.kinetic-title)', { y: 22, opacity: 0, duration: 0.75, stagger: 0.1, delay: 0.2, ease: 'power3.out' });
  }

  // 2. Magnetic Cursor
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const ringLabel = document.getElementById('cursor-label');
  if (dot && ring && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.opacity = '1'; ring.style.opacity = '1';
      dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
    }, { passive: true });

    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('[data-magnetic], a, button')) {
        ring.classList.add('is-hover');
        ring.classList.remove('is-card');
        if (ringLabel) ringLabel.textContent = '';
      } else if (e.target.closest('.product-card')) {
        ring.classList.add('is-card');
        ring.classList.remove('is-hover');
        if (ringLabel) ringLabel.textContent = 'VIEW';
      } else {
        ring.classList.remove('is-hover', 'is-card');
        if (ringLabel) ringLabel.textContent = '';
      }
    });

    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 3. Lenis + GSAP ScrollTrigger
  if (!reducedMotion && typeof window.Lenis !== 'undefined') {
    const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // 4. Apple-Style Scroll Storytelling
  const STORY_DATA = [
    { img: '../../client/public/assets/images/products images/SS EP PIPE/TPM-10.jpg', tag: 'CHAPTER 01 // SS 316L EP PIPE', title: 'Ra ≤ 0.38 µm Mirror Bore' },
    { img: '../../client/public/assets/images/products images/SS LONG BEND/TPM-100.jpg', tag: 'CHAPTER 02 // SANITARY FITTINGS', title: 'Mandrel-Formed Zero-Pocket Radii' },
    { img: '../../client/public/assets/images/products images/ss sms union/TPM-378.jpg', tag: 'CHAPTER 03 // TRI-CLAMP & SMS', title: 'Tool-Free Hygienic Disassembly' },
    { img: '../../client/public/assets/images/products images/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg', tag: 'CHAPTER 04 // ASEPTIC VALVING', title: 'Clean-In-Place Flow Control' }
  ];

  const chapters = document.querySelectorAll('.story-chapter');
  const storyImg = document.getElementById('story-img');
  const storyTag = document.getElementById('story-tag');
  const storyTitle = document.getElementById('story-title');

  function activateChapter(idx) {
    const item = STORY_DATA[idx] || STORY_DATA[0];
    chapters.forEach((c, i) => c.classList.toggle('is-active', i === idx));
    if (storyImg && storyImg.getAttribute('src') !== item.img) {
      storyImg.style.opacity = '0.2';
      setTimeout(() => {
        storyImg.src = item.img;
        storyImg.alt = item.title;
        if (storyTag) storyTag.textContent = item.tag;
        if (storyTitle) storyTitle.textContent = item.title;
        storyImg.style.opacity = '1';
      }, 140);
    }
  }

  chapters.forEach((c, idx) => {
    c.addEventListener('click', () => activateChapter(idx));
  });

  if ('IntersectionObserver' in window) {
    const storyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activateChapter(Number(entry.target.dataset.story));
        }
      });
    }, { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 });
    chapters.forEach((c) => storyObserver.observe(c));
  }

  // 5. Catalogue Rendering & Filtering
  const gridEl = document.getElementById('lux-product-grid');
  const emptyEl = document.getElementById('lux-empty');
  const searchEl = document.getElementById('lux-search');
  const pills = document.querySelectorAll('.filter-pills .pill');
  let activeCat = 'All';
  let query = '';

  function renderProducts() {
    const q = query.trim().toLowerCase();
    const list = VERIFIED_PRODUCTS.filter((p) => {
      const catOk = activeCat === 'All' || p.category === activeCat;
      const qOk = !q || [p.name, p.sku, p.category, p.grade, p.standard, p.finish].join(' ').toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!list.length) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.innerHTML = list.map((p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="p-media">
          <span class="p-badge">VERIFIED PHOTO</span>
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="p-body">
          <span class="p-cat">${p.category}</span>
          <h3>${p.name}</h3>
          <p class="p-meta">${p.grade} &bull; ${p.standard} &bull; ${p.sizes}</p>
          <div class="p-actions">
            <button type="button" class="btn btn-outline-dark" data-view="${p.id}">View Specs</button>
            <button type="button" class="btn btn-magenta" data-quote="${p.id}">Enquire</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function setCat(cat) {
    activeCat = cat;
    pills.forEach((b) => b.classList.toggle('active', b.dataset.filter === cat));
    renderProducts();
  }

  pills.forEach((b) => b.addEventListener('click', () => setCat(b.dataset.filter)));
  searchEl?.addEventListener('input', (e) => { query = e.target.value; renderProducts(); });
  document.getElementById('lux-reset')?.addEventListener('click', () => {
    query = ''; if (searchEl) searchEl.value = ''; setCat('All');
  });

  document.querySelectorAll('[data-cat-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      setCat(el.getAttribute('data-cat-jump'));
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
      document.querySelector('.nav-dropdown')?.classList.remove('open');
    });
  });

  // 6. Modal & Quote Prefill
  const modal = document.getElementById('lux-modal');
  const lmImg = document.getElementById('lm-img');
  const lmCat = document.getElementById('lm-cat');
  const lmTitle = document.getElementById('lm-title');
  const lmSku = document.getElementById('lm-sku');
  const lmDesc = document.getElementById('lm-desc');
  const lmSpecs = document.getElementById('lm-specs');
  const lmQuote = document.getElementById('lm-quote-btn');
  const lmWa = document.getElementById('lm-wa-btn');
  let activeProd = null;

  function openModal(id) {
    const p = VERIFIED_PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    activeProd = p;
    lmImg.src = p.image; lmImg.alt = p.name;
    lmCat.textContent = p.category;
    lmTitle.textContent = p.name;
    lmSku.textContent = `SKU: ${p.sku}`;
    lmDesc.textContent = p.summary;
    lmSpecs.innerHTML = `
      <div><dt>Material Grade</dt><dd>${p.grade}</dd></div>
      <div><dt>Surface Finish</dt><dd>${p.finish}</dd></div>
      <div><dt>Standard</dt><dd>${p.standard}</dd></div>
      <div><dt>Size Range</dt><dd>${p.sizes}</dd></div>
      <div><dt>Documentation</dt><dd>${p.mtc}</dd></div>
      <div><dt>Media Audit</dt><dd>Visually Verified</dd></div>
    `;
    lmWa.href = `https://wa.me/919867304316?text=${encodeURIComponent(`Hello Lotus Tubes, please quote ${p.name} (${p.sku}).`)}`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function prefillQuote(id) {
    const p = VERIFIED_PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const inp = document.getElementById('l-product');
    if (inp) inp.value = `${p.name} (${p.sku})`;
    closeModal();
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('l-name')?.focus(), 400);
  }

  gridEl?.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]');
    const qBtn = e.target.closest('[data-quote]');
    if (v) openModal(v.dataset.view);
    if (qBtn) prefillQuote(qBtn.dataset.quote);
  });

  document.getElementById('lm-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  lmQuote?.addEventListener('click', () => { if (activeProd) prefillQuote(activeProd.id); });

  // 7. Dropdown & Mobile Drawer
  const ddTrigger = document.querySelector('.dropdown-trigger');
  const ddWrap = document.querySelector('.nav-dropdown');
  ddTrigger?.addEventListener('click', () => {
    const open = ddWrap.classList.toggle('open');
    ddTrigger.setAttribute('aria-expanded', String(open));
  });

  const drawer = document.getElementById('mobile-drawer');
  const mobToggle = document.getElementById('mobile-toggle');
  const drClose = document.getElementById('drawer-close');
  function toggleDrawer(open) {
    drawer?.classList.toggle('open', open);
    drawer?.setAttribute('aria-hidden', String(!open));
    mobToggle?.setAttribute('aria-expanded', String(open));
  }
  mobToggle?.addEventListener('click', () => toggleDrawer(true));
  drClose?.addEventListener('click', () => toggleDrawer(false));
  drawer?.addEventListener('click', (e) => { if (e.target === drawer || e.target.tagName === 'A') toggleDrawer(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); toggleDrawer(false); ddWrap?.classList.remove('open'); } });

  // 8. RFQ Validation
  const form = document.getElementById('lux-rfq-form');
  const fb = document.getElementById('l-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = {
      name: document.getElementById('l-name'),
      company: document.getElementById('l-company'),
      email: document.getElementById('l-email'),
      phone: document.getElementById('l-phone'),
      product: document.getElementById('l-product'),
      message: document.getElementById('l-message')
    };
    const errs = {};
    if (!f.name.value.trim()) errs.name = 'Full name is required.';
    if (!f.company.value.trim()) errs.company = 'Company name is required.';
    if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) errs.email = 'Valid business email required.';
    if (f.phone.value.replace(/\D/g, '').length < 7) errs.phone = 'Valid phone number required.';
    if (!f.product.value.trim()) errs.product = 'Specify a product or category.';
    if (f.message.value.trim().length < 8) errs.message = 'Please enter sizes, grade, and quantity.';

    Object.keys(f).forEach((k) => {
      const span = document.getElementById(`l-err-${k}`);
      f[k].classList.toggle('invalid', Boolean(errs[k]));
      if (span) span.textContent = errs[k] || '';
    });

    if (Object.keys(errs).length) {
      fb.hidden = false; fb.className = 'f-feedback error';
      fb.textContent = 'Please correct the highlighted fields.';
      return;
    }

    const ref = `LT-D1-${Math.floor(10000 + Math.random() * 90000)}`;
    fb.hidden = false; fb.className = 'f-feedback success';
    fb.innerHTML = `<strong>Enquiry Validated (${ref})</strong> — Thank you, ${f.name.value.trim()}. Production CRM integration pending. Direct desk: <a href="mailto:sales@lotustubes.com" style="text-decoration:underline;font-weight:600">sales@lotustubes.com</a>`;
    form.reset();
  });

  renderProducts();
  runPreloader();
})();
