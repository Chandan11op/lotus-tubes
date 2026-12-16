/* ==========================================================================
   DESIGN 03: MODERN SWISS INDUSTRIAL — CONTROLLER
   Live Surface Roughness Canvas Profiler + Multi-Facet Filter + BOQ
   ========================================================================== */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VERIFIED_PRODUCTS = [
    { id: 'ss-316l-ep-pipe', sku: 'LT-PIP-316L-EP', name: 'SS 316L Electro Polished (EP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 316L', finishType: 'EP', finish: 'EP (Ra ≤ 0.38 µm)', standard: 'ASTM A270 / A269', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EP PIPE/TPM-10.jpg', summary: 'High-purity electro-polished stainless tube for WFI loops and sterile pharma piping.' },
    { id: 'ss-304-ep-pipe', sku: 'LT-PIP-304-EP', name: 'SS 304 Electro Polished (EP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 304', finishType: 'EP', finish: 'EP (Ra ≤ 0.4 µm)', standard: 'ASTM A270 / 3-A', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EP PIPE/TPM-12.jpg', summary: 'Electropolished SS 304 hygienic tubing for dairy, brewery, and CIP distribution.' },
    { id: 'ss-316l-mp-pipe', sku: 'LT-PIP-316L-MP', name: 'SS 316L Mechanical Polished (MP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 316L', finishType: 'MP', finish: 'MP (Ra ≤ 0.8 µm)', standard: 'ASTM A270', sizes: '3/4" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TPM-1.jpg', summary: '320/400 grit mechanically polished SS 316L sanitary pipe for hygienic process lines.' },
    { id: 'ss-304-mp-pipe', sku: 'LT-PIP-304-MP', name: 'SS 304 Mechanical Polished (MP) Sanitary Pipe', category: 'Sanitary Pipes & Tubes', grade: 'SS 304', finishType: 'MP', finish: 'MP (Ra ≤ 0.8 µm)', standard: 'ASTM A270', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TPM-2.jpg', summary: 'Food and dairy grade mechanically polished SS 304 sanitary pipe.' },
    { id: 'ss-304-seamless-tube', sku: 'LT-TUB-304-SMLS', name: 'SS 304 Seamless Sanitary Tube', category: 'Sanitary Pipes & Tubes', grade: 'SS 304', finishType: 'MP', finish: 'Bright Annealed / MP', standard: 'ASTM A269 / A270', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS ROUND POLISH PIPE/TPM-57.jpg', summary: 'Seamless cold-drawn sanitary tubing with uniform wall thickness.' },
    { id: 'ss-sanitary-90-bend', sku: 'LT-FIT-90B', name: 'SS Sanitary 90° Long Bend', category: 'Sanitary Pipe Fittings', grade: 'SS 304 / SS 316L', finishType: 'EP', finish: 'EP / MP Polish', standard: '3-A / DIN / SMS', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS LONG BEND/TPM-100.jpg', summary: 'Mandrel-formed 90-degree hygienic bend with smooth internal radius.' },
    { id: 'ss-sanitary-equal-tee', sku: 'LT-FIT-EQT', name: 'SS Sanitary Equal Tee', category: 'Sanitary Pipe Fittings', grade: 'SS 304 / SS 316L', finishType: 'MP', finish: 'Sanitary Polish', standard: 'ASTM A270 / 3-A', sizes: '1/2" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS EQUAL TEE/TPM-103.jpg', summary: 'Extruded sanitary equal tee for orbital or manual TIG welding.' },
    { id: 'ss-sanitary-cross-tee', sku: 'LT-FIT-CRS', name: 'SS Sanitary 4-Way Cross Tee', category: 'Sanitary Pipe Fittings', grade: 'SS 316L / SS 304', finishType: 'EP', finish: 'Mirror / EP', standard: 'ASME BPE / 3-A', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SML CROSS TEE/TPM-153.jpg', summary: 'Four-way hygienic manifold cross fitting for compact process headers.' },
    { id: 'ss-sanitary-concentric-reducer', sku: 'LT-FIT-CRED', name: 'SS Sanitary Concentric Reducer', category: 'Sanitary Pipe Fittings', grade: 'SS 316L / SS 304', finishType: 'EP', finish: 'EP / MP', standard: 'ASTM A270 / ASME BPE', sizes: '1"x0.5" – 4"x1.5"', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS CONCENTRIC REDUCER/TPM-121.jpg', summary: 'Laser-marked concentric reducer for symmetric line transitions.' },
    { id: 'ss-tri-clamp-ferrule', sku: 'LT-TC-FER', name: 'SS Tri-Clamp Ferrule (Long & Short)', category: 'Tri-Clamp & Unions', grade: 'SS 316L / SS 304', finishType: 'MP', finish: 'CNC Machined', standard: 'BS 4825 / ASME BPE', sizes: '1/2" – 6" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-394.jpg', summary: 'Precision-faced weld ferrules for tool-free Tri-Clamp assembly.' },
    { id: 'ss-tri-clamp-clamp', sku: 'LT-TC-CLP', name: 'SS Tri-Clamp Single-Pin Heavy Clamp', category: 'Tri-Clamp & Unions', grade: 'SS 304 / SS 316L', finishType: 'MP', finish: 'Investment Cast', standard: '3-A / BS 4825', sizes: '1/2" – 6" TC', mtc: 'Batch Traceable', image: '../../client/public/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-396.jpg', summary: 'Hinged single-pin wing-nut clamp for uniform 360° gasket compression.' },
    { id: 'ss-sms-union', sku: 'LT-UNI-SMS', name: 'SS SMS Hygienic Union Complete', category: 'Tri-Clamp & Unions', grade: 'SS 316L / SS 304', finishType: 'MP', finish: 'Machined Sanitary', standard: 'SMS 1145', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/ss sms union/TPM-378.jpg', summary: 'Complete SMS union assembly with slotted nut, liners, and sealing ring.' },
    { id: 'ss-pipe-holding-clamp', sku: 'LT-TC-PHC', name: 'SS Sanitary Pipe Holding Clamp', category: 'Tri-Clamp & Unions', grade: 'SS 304 / SS 316L', finishType: 'MP', finish: 'Satin / Polished', standard: 'Skid Support', sizes: '1/2" – 4" OD', mtc: 'Material Verified', image: '../../client/public/assets/images/products images/PIPEHOLDING CLAMP/TPM-377.jpg', summary: 'Hinged stainless pipe hanger with welded support stem.' },
    { id: 'ss-sanitary-butterfly-valve', sku: 'LT-VLV-BFV', name: 'SS Sanitary Butterfly Valve (TC End)', category: 'Sanitary Valves', grade: 'SS 316L / SS 304', finishType: 'MP', finish: 'CNC Body / Silicone Seat', standard: '3-A / DIN / SMS', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS BUTTERFLY VALVE/TPM-225.jpg', summary: 'Multi-position pull-handle butterfly valve with Tri-Clamp ends.' },
    { id: 'ss-316l-diaphragm-valve', sku: 'LT-VLV-DIA', name: 'SS 316L Sanitary Diaphragm Valve', category: 'Sanitary Valves', grade: 'SS 316L', finishType: 'EP', finish: 'Weir Aseptic Body', standard: 'ASME BPE / DIN', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg', summary: 'Aseptic weir diaphragm valve with autoclavable handwheel and TC ends.' },
    { id: 'ss-3pc-ball-valve-tc', sku: 'LT-VLV-3PC', name: 'SS 3-Piece Sanitary Ball Valve (TC End)', category: 'Sanitary Valves', grade: 'SS 316L', finishType: 'MP', finish: 'Full Bore / PTFE', standard: '3-A / BS 4825', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS 3PCS BALL VALVE TC END/TPM-370.jpg', summary: 'Three-piece swing-out body ball valve with locking lever handle.' },
    { id: 'pneumatic-sanitary-ball-valve', sku: 'LT-VLV-PNB', name: 'Pneumatic Actuated Sanitary Ball Valve', category: 'Sanitary Valves', grade: 'SS 316L', finishType: 'MP', finish: 'SS Actuator + TC', standard: 'ISO 5211 / NAMUR', sizes: '1/2" – 3" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS 3PCS BALL VALVE TC END/pneumatic-sanitary-ball-valve-tc.jpg', summary: 'Automated stainless pneumatic actuator coupled with a 3-piece sanitary ball valve.' },
    { id: 'ss-sanitary-nrv', sku: 'LT-VLV-NRV', name: 'SS Sanitary Non-Return (Check) Valve', category: 'Sanitary Valves', grade: 'SS 316L / SS 304', finishType: 'MP', finish: 'Spring Hygienic', standard: '3-A / DIN / SMS', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/ss nrv tc end/TPM-238 - Copy.jpg', summary: 'Spring-assisted sanitary check valve preventing backflow in CIP lines.' },
    { id: 'ss-sanitary-spray-ball', sku: 'LT-TNK-SPB', name: 'SS Sanitary Rotary CIP Spray Ball', category: 'Tank & Cleaning', grade: 'SS 316L', finishType: 'EP', finish: '360° Slotted Head', standard: 'CIP Tank Cleaning', sizes: '3/4" – 2" Conn.', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SPRAY BALL VALVE/TPM-310.jpg', summary: 'Self-cleaning rotary spray ball for 360-degree CIP vessel coverage.' },
    { id: 'ss-inline-sight-glass', sku: 'LT-TNK-SGL', name: 'SS Sanitary In-Line Sight Glass (TC End)', category: 'Tank & Cleaning', grade: 'SS 316L', finishType: 'MP', finish: '4-Bolt Caged Frame', standard: '3-A / Tri-Clamp', sizes: '1" – 4" OD', mtc: 'EN 10204 3.1', image: '../../client/public/assets/images/products images/SS SLIGHT GLASS TC END/TPM-324.jpg', summary: '360-degree borosilicate tubular sight glass with protective stainless cage.' }
  ];

  // 1. Live Surface Roughness Canvas Profiler
  const raCanvas = document.getElementById('ra-canvas');
  const epBtn = document.getElementById('prof-ep-btn');
  const mpBtn = document.getElementById('prof-mp-btn');
  const profCode = document.getElementById('prof-code');
  const profTitle = document.getElementById('prof-title');
  const profDesc = document.getElementById('prof-desc');
  let profMode = 'EP';
  let phase = 0;

  function drawProfiler() {
    if (!raCanvas) return;
    const ctx = raCanvas.getContext('2d');
    const w = raCanvas.width, h = raCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Engineering Grid
    ctx.strokeStyle = 'rgba(203,213,225,0.12)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 38) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 38) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // Center Baseline
    ctx.strokeStyle = 'rgba(45,140,255,0.45)';
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
    ctx.setLineDash([]);

    // Waveform
    const amp = profMode === 'EP' ? 12 : 44;
    const freq = profMode === 'EP' ? 0.025 : 0.075;
    ctx.strokeStyle = profMode === 'EP' ? '#00f0ff' : '#FF007A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const y = h / 2 + Math.sin(x * freq + phase) * amp * 0.65 + Math.cos(x * freq * 1.9 - phase) * amp * 0.35;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (!reducedMotion) {
      phase += 0.03;
      requestAnimationFrame(drawProfiler);
    }
  }

  function setProfMode(mode) {
    profMode = mode;
    epBtn?.classList.toggle('active', mode === 'EP');
    mpBtn?.classList.toggle('active', mode === 'MP');
    epBtn?.setAttribute('aria-pressed', String(mode === 'EP'));
    mpBtn?.setAttribute('aria-pressed', String(mode === 'MP'));
    if (mode === 'EP') {
      profCode.textContent = 'ELECTRO-POLISHED (EP)';
      profTitle.textContent = 'Mirror-Grade Pharma & Biotech Bore';
      profDesc.textContent = 'Electrochemical polishing dissolves microscopic surface peaks, achieving Ra ≤ 0.38 µm (15 µin) for WFI loops and sterile cleanrooms.';
    } else {
      profCode.textContent = 'MECHANICAL-POLISHED (MP)';
      profTitle.textContent = '320/400 Grit Dairy & Food Finish';
      profDesc.textContent = 'Precision abrasive polishing achieves Ra ≤ 0.8 µm for dairy pasteurizers, brewery transfer lines, and food-grade CIP loops.';
    }
    if (reducedMotion) drawProfiler();
  }

  epBtn?.addEventListener('click', () => setProfMode('EP'));
  mpBtn?.addEventListener('click', () => setProfMode('MP'));

  // 2. Catalogue State & Rendering
  const state = { search: '', cat: 'All', grade: 'All', finish: 'All', view: 'grid', boq: [] };
  const gridEl = document.getElementById('swiss-grid'), tableWrap = document.getElementById('swiss-table-wrap'), tbodyEl = document.getElementById('swiss-tbody'), emptyEl = document.getElementById('swiss-empty'), countEl = document.getElementById('results-count');
  const searchInp = document.getElementById('swiss-search'), catSel = document.getElementById('filter-cat'), gradeSel = document.getElementById('filter-grade'), finishSel = document.getElementById('filter-finish');

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return VERIFIED_PRODUCTS.filter((p) => {
      const catOk = state.cat === 'All' || p.category === state.cat;
      const gradeOk = state.grade === 'All' || p.grade.includes(state.grade);
      const finishOk = state.finish === 'All' || p.finishType === state.finish;
      const qOk = !q || [p.name, p.sku, p.category, p.grade, p.standard, p.finish].join(' ').toLowerCase().includes(q);
      return catOk && gradeOk && finishOk && qOk;
    });
  }

  function render() {
    const items = getFiltered();
    countEl.textContent = `Showing ${items.length} of ${VERIFIED_PRODUCTS.length} verified products`;
    if (!items.length) { gridEl.hidden = true; tableWrap.hidden = true; emptyEl.hidden = false; return; }
    emptyEl.hidden = true;
    if (state.view === 'grid') {
      gridEl.hidden = false; tableWrap.hidden = true;
      gridEl.innerHTML = items.map((p) => `
        <article class="swiss-card">
          <div class="sc-img"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
          <span class="sc-sku">${p.sku}</span>
          <h3>${p.name}</h3>
          <p class="sc-meta">${p.grade} &bull; ${p.finish} &bull; ${p.standard} &bull; ${p.sizes}</p>
          <div class="sc-actions">
            <button type="button" class="s-btn s-btn-outline" data-spec="${p.id}">Specs</button>
            <button type="button" class="s-btn s-btn-blue" data-boq="${p.id}">+ Add to BOQ</button>
          </div>
        </article>
      `).join('');
    } else {
      gridEl.hidden = true; tableWrap.hidden = false;
      tbodyEl.innerHTML = items.map((p) => `
        <tr>
          <td><img class="tbl-thumb" src="${p.image}" alt="${p.name}" loading="lazy"></td>
          <td><code>${p.sku}</code></td>
          <td><strong>${p.name}</strong></td>
          <td>${p.grade}</td>
          <td>${p.finish}</td>
          <td>${p.standard}</td>
          <td>${p.sizes}</td>
          <td>
            <div style="display:flex;gap:6px;">
              <button type="button" class="s-btn s-btn-outline s-btn-sm" data-spec="${p.id}">Specs</button>
              <button type="button" class="s-btn s-btn-blue s-btn-sm" data-boq="${p.id}">+ BOQ</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  searchInp?.addEventListener('input', (e) => { state.search = e.target.value; render(); });
  catSel?.addEventListener('change', (e) => { state.cat = e.target.value; render(); });
  gradeSel?.addEventListener('change', (e) => { state.grade = e.target.value; render(); });
  finishSel?.addEventListener('change', (e) => { state.finish = e.target.value; render(); });

  function resetAll() {
    state.search = ''; state.cat = 'All'; state.grade = 'All'; state.finish = 'All';
    if (searchInp) searchInp.value = ''; if (catSel) catSel.value = 'All'; if (gradeSel) gradeSel.value = 'All'; if (finishSel) finishSel.value = 'All';
    render();
  }
  document.getElementById('swiss-reset')?.addEventListener('click', resetAll);
  document.getElementById('swiss-empty-reset')?.addEventListener('click', resetAll);

  const gridBtn = document.getElementById('view-grid-btn'), tableBtn = document.getElementById('view-table-btn');
  gridBtn?.addEventListener('click', () => { state.view = 'grid'; gridBtn.classList.add('active'); tableBtn.classList.remove('active'); render(); });
  tableBtn?.addEventListener('click', () => { state.view = 'table'; tableBtn.classList.add('active'); gridBtn.classList.remove('active'); render(); });

  // 3. BOQ Basket
  const boqDrawer = document.getElementById('boq-drawer'), boqCount = document.getElementById('boq-count'), boqItemsEl = document.getElementById('boq-items');
  function renderBoq() {
    boqCount.textContent = String(state.boq.length);
    if (!state.boq.length) { boqItemsEl.innerHTML = '<p style="color:#475569;font-size:13.5px;">Your BOQ basket is empty. Add components from the catalogue.</p>'; return; }
    boqItemsEl.innerHTML = state.boq.map((item, idx) => `
      <div class="boq-item">
        <div><strong>${item.name}</strong><br><small style="color:#475569">${item.sku} &bull; ${item.grade}</small></div>
        <button type="button" class="boq-rm" data-rm-boq="${idx}" aria-label="Remove ${item.name}">&times;</button>
      </div>
    `).join('');
  }
  function addToBoq(id) {
    const p = VERIFIED_PRODUCTS.find((x) => x.id === id); if (!p) return;
    if (!state.boq.some((x) => x.id === id)) state.boq.push(p);
    renderBoq(); boqDrawer.hidden = false;
  }
  boqItemsEl?.addEventListener('click', (e) => { const rm = e.target.closest('[data-rm-boq]'); if (rm) { state.boq.splice(Number(rm.dataset.rmBoq), 1); renderBoq(); } });
  document.getElementById('boq-open-btn')?.addEventListener('click', () => { renderBoq(); boqDrawer.hidden = false; });
  document.getElementById('boq-close')?.addEventListener('click', () => { boqDrawer.hidden = true; });
  boqDrawer?.addEventListener('click', (e) => { if (e.target === boqDrawer) boqDrawer.hidden = true; });
  document.getElementById('boq-clear')?.addEventListener('click', () => { state.boq = []; renderBoq(); });
  document.getElementById('boq-transfer')?.addEventListener('click', () => {
    const ta = document.getElementById('s-boq');
    if (ta && state.boq.length) ta.value = state.boq.map((x, i) => `${i + 1}. ${x.name} (${x.sku}) — Grade: ${x.grade}, Sizes: `).join('\n');
    boqDrawer.hidden = true; document.getElementById('rfq')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('s-name')?.focus(), 400);
  });

  // 4. Modal, Mobile Menu, RFQ Validation
  const modal = document.getElementById('swiss-modal'), smImg = document.getElementById('sm-img'), smSku = document.getElementById('sm-sku'), smTitle = document.getElementById('sm-title'), smDesc = document.getElementById('sm-desc'), smTable = document.getElementById('sm-table'), smAddBoq = document.getElementById('sm-add-boq'), smWa = document.getElementById('sm-wa');
  let activeModalId = null;

  function openSpecModal(id) {
    const p = VERIFIED_PRODUCTS.find((x) => x.id === id); if (!p) return;
    activeModalId = p.id; smImg.src = p.image; smImg.alt = p.name; smSku.textContent = `${p.sku} // ${p.category}`;
    smTitle.textContent = p.name; smDesc.textContent = p.summary;
    smTable.innerHTML = `<tr><td>Material Grade</td><td>${p.grade}</td></tr><tr><td>Surface Finish</td><td>${p.finish}</td></tr><tr><td>Applicable Standard</td><td>${p.standard}</td></tr><tr><td>Size Range</td><td>${p.sizes}</td></tr><tr><td>Documentation</td><td>${p.mtc}</td></tr>`;
    smWa.href = `https://wa.me/919867304316?text=${encodeURIComponent(`Hello Lotus Tubes, please share quotation for ${p.name} (${p.sku}).`)}`;
    modal.hidden = false;
  }
  function closeSpecModal() { modal.hidden = true; }
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-spec]'), b = e.target.closest('[data-boq]');
    if (s) openSpecModal(s.dataset.spec); if (b) addToBoq(b.dataset.boq);
  });
  document.getElementById('sm-close')?.addEventListener('click', closeSpecModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeSpecModal(); });
  smAddBoq?.addEventListener('click', () => { if (activeModalId) { closeSpecModal(); addToBoq(activeModalId); } });

  const menuBtn = document.getElementById('swiss-menu-btn'), mobileNav = document.getElementById('swiss-mobile-nav');
  menuBtn?.addEventListener('click', () => { const open = mobileNav.hidden; mobileNav.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); });
  mobileNav?.addEventListener('click', (e) => { if (e.target.tagName === 'A') { mobileNav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeSpecModal(); boqDrawer.hidden = true; } });

  const form = document.getElementById('swiss-rfq-form'), fb = document.getElementById('s-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = { name: document.getElementById('s-name'), company: document.getElementById('s-company'), email: document.getElementById('s-email'), phone: document.getElementById('s-phone'), boq: document.getElementById('s-boq') };
    const errs = {};
    if (!f.name.value.trim()) errs.name = 'Required';
    if (!f.company.value.trim()) errs.company = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) errs.email = 'Valid business email required';
    if (f.phone.value.replace(/\D/g, '').length < 7) errs.phone = 'Valid phone required';
    if (f.boq.value.trim().length < 8) errs.boq = 'Enter BOQ items or specifications';
    Object.keys(f).forEach((k) => { const s = document.getElementById(`s-err-${k}`); f[k].classList.toggle('invalid', Boolean(errs[k])); if (s) s.textContent = errs[k] || ''; });
    if (Object.keys(errs).length) { fb.hidden = false; fb.className = 'sf-feedback error'; fb.textContent = 'Please complete all highlighted fields.'; return; }
    const ref = `LT-D3-${Math.floor(10000 + Math.random() * 90000)}`;
    fb.hidden = false; fb.className = 'sf-feedback success';
    fb.innerHTML = `<strong>BOQ / RFQ Validated (${ref})</strong> — Thank you, ${f.name.value.trim()}. Prototype validation complete (production API integration pending). Direct desk: <a href="mailto:sales@lotustubes.com" style="text-decoration:underline;font-weight:600">sales@lotustubes.com</a>`;
    form.reset();
  });

  if (!reducedMotion && typeof window.gsap !== 'undefined') {
    window.gsap.from('.swiss-anim', { y: 24, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out' });
  }

  render();
  renderBoq();
  drawProfiler();
})();
