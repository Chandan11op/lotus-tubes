/* ==========================================================================
   DESIGN 02: CINEMATIC ENGINEERING (WEBGL EDITION) — CONTROLLER
   Three.js 3D Metallic Flow Sculpture + Particle Field + GSAP + Inspector
   ========================================================================== */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VERIFIED_PRODUCTS = [
    { id: 'ss-316l-ep-pipe', sku: 'LT-PIP-316L-EP', name: 'SS 316L Electro Polished (EP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 316L', finish: 'EP (Ra ≤ 0.38 µm)', standard: 'ASTM A270 / A269', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EP PIPE/TPM-10.jpg', summary: 'Electro-polished internal bore for sterile WFI loops, biotech fermenters, and cleanroom process piping.', flagship: true },
    { id: 'ss-sanitary-butterfly-valve', sku: 'LT-VLV-BFV', name: 'SS Sanitary Butterfly Valve (TC End)', category: 'Sanitary Valves', grade: 'SS 316L / 304', finish: 'CNC Body / Silicone Seat', standard: '3-A / DIN / SMS', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS BUTTERFLY VALVE/TPM-225.jpg', summary: 'Multi-position pull-handle hygienic butterfly valve with Tri-Clamp ends for rapid line shutoff.', flagship: true },
    { id: 'ss-316l-diaphragm-valve', sku: 'LT-VLV-DIA', name: 'SS 316L Sanitary Diaphragm Valve', category: 'Sanitary Valves', grade: 'SS 316L', finish: 'Weir Aseptic Body', standard: 'ASME BPE / DIN', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg', summary: 'Aseptic weir diaphragm valve with autoclavable handwheel and TC ends for pharmaceutical sterile loops.', flagship: true },
    { id: 'pneumatic-sanitary-ball-valve', sku: 'LT-VLV-PNB', name: 'Pneumatic Actuated Sanitary Ball Valve', category: 'Sanitary Valves', grade: 'SS 316L', finish: 'SS Actuator + TC Ends', standard: 'ISO 5211 / NAMUR', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS 3PCS BALL VALVE TC END/pneumatic-sanitary-ball-valve-tc.jpg', summary: 'Automated stainless pneumatic actuator coupled with a 3-piece sanitary ball valve and position dome.', flagship: true },
    { id: 'ss-tri-clamp-ferrule', sku: 'LT-TC-FER', name: 'SS Tri-Clamp Ferrule (Long & Short)', category: 'Tri-Clamp & Unions', grade: 'SS 316L / 304', finish: 'CNC Machined', standard: 'BS 4825 / ASME BPE', sizes: '1/2" – 6" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-394.jpg', summary: 'Precision-faced weld ferrules for tool-free Tri-Clamp hygienic connections.', flagship: true },
    { id: 'ss-inline-sight-glass', sku: 'LT-TNK-SGL', name: 'SS Sanitary In-Line Sight Glass (TC End)', category: 'Tank & Cleaning', grade: 'SS 316L + Borosilicate', finish: '4-Bolt Caged Frame', standard: '3-A / Tri-Clamp', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SLIGHT GLASS TC END/TPM-324.jpg', summary: '360-degree borosilicate tubular sight glass with protective stainless cage and TC ends.', flagship: true },
    { id: 'ss-304-ep-pipe', sku: 'LT-PIP-304-EP', name: 'SS 304 Electro Polished (EP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 304', finish: 'EP (Ra ≤ 0.4 µm)', standard: 'ASTM A270 / 3-A', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EP PIPE/TPM-12.jpg', summary: 'Electropolished SS 304 hygienic tubing for dairy pasteurization, breweries, and CIP distribution.' },
    { id: 'ss-316l-mp-pipe', sku: 'LT-PIP-316L-MP', name: 'SS 316L Mechanical Polished (MP) Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 316L', finish: 'MP (Ra ≤ 0.8 µm)', standard: 'ASTM A270', sizes: '3/4" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TPM-1.jpg', summary: '320/400 grit mechanically polished SS 316L sanitary pipe for hygienic fluid transfer.' },
    { id: 'ss-sanitary-90-bend', sku: 'LT-FIT-90B', name: 'SS Sanitary 90° Long Bend', category: 'Sanitary Pipe Fittings', grade: 'SS 304 / 316L', finish: 'EP / MP Polish', standard: '3-A / DIN / SMS', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS LONG BEND/TPM-100.jpg', summary: 'Mandrel-formed 90-degree hygienic bend with smooth internal radius.' },
    { id: 'ss-sanitary-equal-tee', sku: 'LT-FIT-EQT', name: 'SS Sanitary Equal Tee', category: 'Sanitary Pipe Fittings', grade: 'SS 304 / 316L', finish: 'Sanitary Polish', standard: 'ASTM A270 / 3-A', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EQUAL TEE/TPM-103.jpg', summary: 'Extruded sanitary equal tee with smooth branch transitions for orbital welding.' },
    { id: 'ss-sanitary-cross-tee', sku: 'LT-FIT-CRS', name: 'SS Sanitary 4-Way Cross Tee', category: 'Sanitary Pipe Fittings', grade: 'SS 316L / 304', finish: 'Mirror Polish', standard: 'ASME BPE / 3-A', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SML CROSS TEE/TPM-153.jpg', summary: 'Four-way hygienic manifold cross fitting for compact process headers.' },
    { id: 'ss-sanitary-concentric-reducer', sku: 'LT-FIT-CRED', name: 'SS Sanitary Concentric Reducer', category: 'Sanitary Pipe Fittings', grade: 'SS 316L / 304', finish: 'EP / MP', standard: 'ASTM A270 / ASME BPE', sizes: '1"x0.5" – 4"x1.5"', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS CONCENTRIC REDUCER/TPM-121.jpg', summary: 'Laser-marked concentric reducer for symmetric line transitions.' },
    { id: 'ss-tri-clamp-clamp', sku: 'LT-TC-CLP', name: 'SS Tri-Clamp Single-Pin Heavy Clamp', category: 'Tri-Clamp & Unions', grade: 'SS 304 / 316', finish: 'Investment Cast', standard: '3-A / BS 4825', sizes: '1/2" – 6" TC', mtc: 'Batch Traceable', image: '../../client/public/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-396.jpg', summary: 'Hinged single-pin wing-nut clamp for uniform 360° Tri-Clamp gasket compression.' },
    { id: 'ss-sms-union', sku: 'LT-UNI-SMS', name: 'SS SMS Hygienic Union Complete', category: 'Tri-Clamp & Unions', grade: 'SS 316L / 304', finish: 'Sanitary Machined', standard: 'SMS 1145', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/ss sms union/TPM-378.jpg', summary: 'Complete SMS union assembly with slotted nut, male/weld liners, and seal ring.' },
    { id: 'ss-3pc-ball-valve-tc', sku: 'LT-VLV-3PC', name: 'SS 3-Piece Sanitary Ball Valve (TC End)', category: 'Sanitary Valves', grade: 'SS 316L', finish: 'Full Bore / PTFE', standard: '3-A / BS 4825', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS 3PCS BALL VALVE TC END/TPM-370.jpg', summary: 'Three-piece swing-out body ball valve with locking lever handle and TC ends.' },
    { id: 'ss-sanitary-nrv', sku: 'LT-VLV-NRV', name: 'SS Sanitary Non-Return (Check) Valve', category: 'Sanitary Valves', grade: 'SS 316L / 304', finish: 'Spring Hygienic', standard: '3-A / DIN / SMS', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/ss nrv tc end/TPM-238 - Copy.jpg', summary: 'Spring-assisted sanitary check valve preventing backflow in CIP and product lines.' },
    { id: 'ss-sanitary-spray-ball', sku: 'LT-TNK-SPB', name: 'SS Sanitary Rotary CIP Spray Ball', category: 'Tank & Cleaning', grade: 'SS 316L', finish: '360° Slotted Head', standard: 'CIP Tank Cleaning', sizes: '3/4" – 2" Conn.', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SPRAY BALL VALVE/TPM-310.jpg', summary: 'Self-cleaning rotary spray ball delivering 360-degree CIP coverage inside tanks.' }
  ];

  // 1. Boot Curtain
  const boot = document.getElementById('boot-curtain');
  const bootCode = document.getElementById('boot-code');
  if (boot && !reducedMotion) {
    let p = 0;
    const t = setInterval(() => {
      p = Math.min(100, p + 25);
      if (bootCode) bootCode.textContent = `INITIALIZING FLOW TELEMETRY // ${String(p).padStart(2, '0')}%`;
      if (p >= 100) {
        clearInterval(t);
        setTimeout(() => boot.classList.add('done'), 160);
      }
    }, 60);
  } else {
    boot?.classList.add('done');
  }

  // 2. Live Three.js WebGL 3D Scene
  function initWebGL() {
    const canvas = document.getElementById('webgl-stage');
    if (!canvas || reducedMotion || typeof window.THREE === 'undefined') return;
    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    // Metallic Wireframe TorusKnot (Tubular Flow Sculpture)
    const geo = new THREE.TorusKnotGeometry(2.1, 0.42, 140, 24);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x00dbe9,
      metalness: 0.85,
      roughness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    const knot = new THREE.Mesh(geo, mat);
    knot.position.set(2.4, 0.2, -1);
    scene.add(knot);

    // Cyan & Magenta Particle Field
    const pCount = 650;
    const positions = new Float32Array(pCount * 3);
    const colors = new Float32Array(pCount * 3);
    const cCyan = new THREE.Color(0x00f0ff);
    const cMag = new THREE.Color(0xff007a);
    for (let i = 0; i < pCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const col = i % 3 === 0 ? cMag : cCyan;
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.75 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const light1 = new THREE.PointLight(0x00f0ff, 2.2, 20);
    light1.position.set(4, 4, 5);
    const light2 = new THREE.PointLight(0xff007a, 2.0, 20);
    light2.position.set(-4, -3, 4);
    scene.add(light1, light2);

    let targetX = 0, targetY = 0;
    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    }, { passive: true });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    (function animate() {
      const scrollRatio = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      knot.rotation.x += 0.0025;
      knot.rotation.y += 0.0035;
      knot.position.y = 0.2 - scrollRatio * 1.4;
      particles.rotation.y = scrollRatio * 1.2 + targetX * 0.4;
      particles.rotation.x = targetY * 0.3;
      camera.position.x += (targetX * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-targetY * 0.8 - camera.position.y) * 0.04;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    })();
  }

  // 3. Reticle Cursor & Magnetic Buttons
  const reticle = document.getElementById('reticle-cursor');
  if (reticle && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY; reticle.style.opacity = '1';
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.22; ry += (my - ry) * 0.22;
      reticle.style.left = `${rx}px`; reticle.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', (e) => {
      reticle.classList.toggle('active', Boolean(e.target.closest('a, button, .insp-tab')));
    });
  }

  // 4. Scroll Progress + Lenis
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${docH > 0 ? (window.scrollY / docH) * 100 : 0}%`;
  }, { passive: true });

  if (!reducedMotion && typeof window.Lenis !== 'undefined') {
    const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(0);
  }

  // 5. Hero 3D Tilt
  const tiltStage = document.getElementById('tilt-stage');
  if (tiltStage && !reducedMotion) {
    tiltStage.addEventListener('mousemove', (e) => {
      const r = tiltStage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tiltStage.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    tiltStage.addEventListener('mouseleave', () => { tiltStage.style.transform = ''; });
  }

  // 6. Inspector Stage
  const flagships = VERIFIED_PRODUCTS.filter((p) => p.flagship);
  const tabsEl = document.getElementById('inspector-tabs');
  const stageImg = document.getElementById('stage-img');
  const stageSku = document.getElementById('stage-sku');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageSpecs = document.getElementById('stage-specs');
  const stageRfqBtn = document.getElementById('stage-rfq-btn');
  const stageWaBtn = document.getElementById('stage-wa-btn');
  let selectedFlagship = flagships[0];

  function selectInspector(id) {
    const item = flagships.find((p) => p.id === id) || flagships[0];
    selectedFlagship = item;
    tabsEl.querySelectorAll('.insp-tab').forEach((b) => {
      const active = b.dataset.id === item.id;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    stageImg.src = item.image; stageImg.alt = item.name;
    stageSku.textContent = item.sku;
    stageTitle.textContent = item.name;
    stageDesc.textContent = item.summary;
    stageSpecs.innerHTML = `
      <div class="tele-box"><span>Material Grade</span><strong>${item.grade}</strong></div>
      <div class="tele-box"><span>Surface Finish</span><strong>${item.finish}</strong></div>
      <div class="tele-box"><span>Standard</span><strong>${item.standard}</strong></div>
      <div class="tele-box"><span>Size Range</span><strong>${item.sizes}</strong></div>
    `;
    stageWaBtn.href = `https://wa.me/919867304316?text=${encodeURIComponent(`Hello Lotus Tubes, please quote ${item.name} (${item.sku}).`)}`;
  }

  if (tabsEl) {
    tabsEl.innerHTML = flagships.map((p, idx) => `
      <button type="button" class="insp-tab ${idx === 0 ? 'active' : ''}" role="tab" aria-selected="${idx === 0}" data-id="${p.id}">
        <span>${p.sku}</span>
        <strong>${p.name}</strong>
      </button>
    `).join('');
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.insp-tab');
      if (btn) selectInspector(btn.dataset.id);
    });
    selectInspector(flagships[0].id);
  }
  stageRfqBtn?.addEventListener('click', () => prefillRfq(selectedFlagship.id));

  // 7. Horizontal Rail
  const railTrack = document.getElementById('rail-track');
  if (railTrack) {
    railTrack.innerHTML = VERIFIED_PRODUCTS.slice(0, 10).map((p) => `
      <article class="rail-card">
        <div class="rail-img"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
        <div class="rail-body">
          <span class="code-micro cyan">${p.grade}</span>
          <h3>${p.name}</h3>
          <p>${p.standard} &bull; ${p.sizes}</p>
        </div>
      </article>
    `).join('');
    document.getElementById('rail-prev')?.addEventListener('click', () => railTrack.scrollBy({ left: -342, behavior: reducedMotion ? 'auto' : 'smooth' }));
    document.getElementById('rail-next')?.addEventListener('click', () => railTrack.scrollBy({ left: 342, behavior: reducedMotion ? 'auto' : 'smooth' }));
  }

  // 8. Catalogue Grid
  const cineGrid = document.getElementById('cine-grid');
  const cineEmpty = document.getElementById('cine-empty');
  const cineSearch = document.getElementById('cine-search-input');
  const cineFilterBtns = document.querySelectorAll('#cine-filters .c-pill');
  let activeCat = 'All', searchQuery = '';

  function renderCineGrid() {
    const q = searchQuery.trim().toLowerCase();
    const list = VERIFIED_PRODUCTS.filter((p) => {
      const catMatch = activeCat === 'All' || p.category === activeCat;
      const qMatch = !q || [p.name, p.sku, p.category, p.grade, p.standard].join(' ').toLowerCase().includes(q);
      return catMatch && qMatch;
    });
    if (!list.length) { cineGrid.innerHTML = ''; cineEmpty.hidden = false; return; }
    cineEmpty.hidden = true;
    cineGrid.innerHTML = list.map((p) => `
      <article class="cine-card">
        <div class="cine-card-img"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
        <div class="cine-card-body">
          <span class="code-micro cyan">${p.sku}</span>
          <h3>${p.name}</h3>
          <p>${p.grade} &bull; ${p.finish} &bull; ${p.sizes}</p>
          <div class="cine-card-actions">
            <button type="button" class="btn-cine btn-cine-ghost" data-cm-open="${p.id}">Specs</button>
            <button type="button" class="btn-cine btn-cine-magenta" data-cm-rfq="${p.id}">Quote</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  cineFilterBtns.forEach((b) => b.addEventListener('click', () => {
    activeCat = b.dataset.cat;
    cineFilterBtns.forEach((x) => x.classList.toggle('active', x === b));
    renderCineGrid();
  }));
  cineSearch?.addEventListener('input', (e) => { searchQuery = e.target.value; renderCineGrid(); });
  document.getElementById('cine-reset')?.addEventListener('click', () => {
    activeCat = 'All'; searchQuery = ''; if (cineSearch) cineSearch.value = '';
    cineFilterBtns.forEach((x) => x.classList.toggle('active', x.dataset.cat === 'All'));
    renderCineGrid();
  });

  // 9. Modal & Drawer & RFQ
  const modal = document.getElementById('cine-modal');
  const cmImg = document.getElementById('cm-img'), cmSku = document.getElementById('cm-sku'), cmTitle = document.getElementById('cm-title'), cmDesc = document.getElementById('cm-desc'), cmSpecs = document.getElementById('cm-specs'), cmRfq = document.getElementById('cm-rfq'), cmWa = document.getElementById('cm-wa');
  let modalProduct = null;

  function openModal(id) {
    const p = VERIFIED_PRODUCTS.find((x) => x.id === id); if (!p) return;
    modalProduct = p; cmImg.src = p.image; cmImg.alt = p.name;
    cmSku.textContent = `${p.sku} // ${p.category}`; cmTitle.textContent = p.name; cmDesc.textContent = p.summary;
    cmSpecs.innerHTML = `<div class="tele-box"><span>Grade</span><strong>${p.grade}</strong></div><div class="tele-box"><span>Finish</span><strong>${p.finish}</strong></div><div class="tele-box"><span>Standard</span><strong>${p.standard}</strong></div><div class="tele-box"><span>Sizes</span><strong>${p.sizes}</strong></div>`;
    cmWa.href = `https://wa.me/919867304316?text=${encodeURIComponent(`Hello Lotus Tubes, please share specs & pricing for ${p.name} (${p.sku}).`)}`;
    modal.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ''; }
  function prefillRfq(id) {
    const p = VERIFIED_PRODUCTS.find((x) => x.id === id); if (!p) return;
    const inp = document.getElementById('c-product'); if (inp) inp.value = `${p.name} (${p.sku})`;
    closeModal(); document.getElementById('quote')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('c-name')?.focus(), 400);
  }

  cineGrid?.addEventListener('click', (e) => {
    const o = e.target.closest('[data-cm-open]'), r = e.target.closest('[data-cm-rfq]');
    if (o) openModal(o.dataset.cmOpen); if (r) prefillRfq(r.dataset.cmRfq);
  });
  document.getElementById('cm-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  cmRfq?.addEventListener('click', () => { if (modalProduct) prefillRfq(modalProduct.id); });

  const drawer = document.getElementById('cine-drawer'), burger = document.getElementById('cine-burger'), drawerClose = document.getElementById('cine-drawer-close');
  function toggleDrawer(open) { drawer?.classList.toggle('open', open); drawer?.setAttribute('aria-hidden', String(!open)); burger?.setAttribute('aria-expanded', String(open)); }
  burger?.addEventListener('click', () => toggleDrawer(true));
  drawerClose?.addEventListener('click', () => toggleDrawer(false));
  drawer?.addEventListener('click', (e) => { if (e.target === drawer || e.target.tagName === 'A') toggleDrawer(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); toggleDrawer(false); } });

  const form = document.getElementById('cine-rfq-form'), fb = document.getElementById('c-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const map = { name: document.getElementById('c-name'), company: document.getElementById('c-company'), email: document.getElementById('c-email'), phone: document.getElementById('c-phone'), product: document.getElementById('c-product'), message: document.getElementById('c-message') };
    const errs = {};
    if (!map.name.value.trim()) errs.name = 'Required';
    if (!map.company.value.trim()) errs.company = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(map.email.value.trim())) errs.email = 'Valid email required';
    if (map.phone.value.replace(/\D/g, '').length < 7) errs.phone = 'Valid phone required';
    if (!map.product.value.trim()) errs.product = 'Specify component';
    if (map.message.value.trim().length < 8) errs.message = 'Provide sizes & quantity';
    Object.keys(map).forEach((k) => { const s = document.getElementById(`c-err-${k}`); map[k].classList.toggle('invalid', Boolean(errs[k])); if (s) s.textContent = errs[k] || ''; });
    if (Object.keys(errs).length) { fb.hidden = false; fb.className = 'c-feedback error'; fb.textContent = 'Please complete all required RFQ fields.'; return; }
    const ref = `LT-D2-${Math.floor(10000 + Math.random() * 90000)}`;
    fb.hidden = false; fb.className = 'c-feedback success';
    fb.innerHTML = `<strong>RFQ Validated (${ref})</strong> — Thank you, ${map.name.value.trim()}. Prototype validation succeeded (production API pending). Direct desk: <a href="mailto:sales@lotustubes.com" style="text-decoration:underline">sales@lotustubes.com</a>`;
    form.reset();
  });

  if (!reducedMotion && typeof window.gsap !== 'undefined') {
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    gsap.from('.hero-anim', { y: 30, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' });
  }

  renderCineGrid();
  window.addEventListener('load', initWebGL);
})();
