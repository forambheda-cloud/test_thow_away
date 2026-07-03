/* ============================================================================
   EY Strategy Proposal — application logic (render + interactivity)
   ========================================================================== */
(function () {
  const D = window.EY_DATA, C = window.EYCharts;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const cv = C.cssVar;

  /* ---- inline icons ---------------------------------------------------- */
  const ICON = {
    margin:'<path d="M3 3v18h18"/><path d="M7 14l3-3 3 2 5-6"/>',
    talent:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M17 8h4M19 6v4"/>',
    automation:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>',
    supply:'<path d="M3 7h11v8H3zM14 10h4l3 3v2h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    esg:'<path d="M12 3c4 3 6 6 6 10a6 6 0 01-12 0c0-4 2-7 6-10z"/><path d="M12 21v-8"/>',
    demand:'<path d="M3 17l5-5 4 3 6-8"/><path d="M17 7h4v4"/>',
    notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v4h4M9 12h7M9 16h5"/>',
    report:'<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    linkedin:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v6M7 7v.01M11 16v-4a2 2 0 014 0v4"/>',
    media:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    check:'<path d="M4 12l5 5L20 6"/>'
  };
  const icon = (k, w) => `<svg viewBox="0 0 24 24" width="${w||22}" height="${w||22}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON[k]||''}</svg>`;
  const SRC = { notes:'Meeting notes', report:'Annual report', linkedin:'LinkedIn', media:'Media' };
  const srcTag = (t, label) => `<span class="src-tag ${t}">${icon(t,12)}${label||SRC[t]}</span>`;
  const cu = (target, o) => { o=o||{}; return `<span class="countup" data-target="${target}" data-decimals="${o.decimals||0}" data-prefix="${o.prefix||''}" data-suffix="${o.suffix||''}">${o.prefix||''}0${o.suffix||''}</span>`; };
  const trendArrow = t => t==='up'?'▲':t==='down'?'▼':'▬';
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---- meeting-notes context state (qualitative; never changes numbers) --- */
  let appliedNotes = null;   // raw notes text, or null for demo baseline
  let ctxResult = null;      // EYContext.derive(appliedNotes) or null
  function recomputeCtx() { ctxResult = (appliedNotes && window.EYContext) ? window.EYContext.derive(appliedNotes) : null; }

  /* ==================================================================== */
  /*  HERO + FOOTER                                                       */
  /* ==================================================================== */
  function renderHero() {
    $('#heroSub').textContent = D.meta.subtitle;
    $('#heroMeta').innerHTML = [
      ['Prepared for', D.meta.client],
      ['Prepared by', 'EY Business Consulting'],
      ['Date', D.meta.date]
    ].map(([k,v]) => `<div class="item"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
    $('#heroConf').textContent = D.meta.confidentiality;
    $('#footMeta').innerHTML = `<span>${D.meta.client}</span><span>${D.meta.date}</span><span>${D.meta.confidentiality}</span>`;
    $('#footDisclaimer').textContent = D.meta.disclaimer;
    $('#ribbonText').textContent = D.meta.disclaimer;
  }

  /* ==================================================================== */
  /*  SECTION 1 · UNDERSTANDING                                           */
  /* ==================================================================== */
  function renderUnderstanding() {
    const U = D.understanding;
    $('#uProfileLead').innerHTML = U.profile.description +
      ` <span class="text-muted">(Founded ${U.profile.founded} · HQ ${U.profile.hq} · ${U.profile.listing}.)</span>`;

    // hero stats
    $('#uHeroStats').innerHTML = U.heroStats.map(s => `
      <div class="stat ${s.accent?'accent':''}">
        <div class="stat-val">${cu(s.value,{decimals:s.decimals||0,prefix:s.prefix||'',suffix:s.suffix||''})}</div>
        <div class="stat-label">${s.label}</div>
        <div class="stat-sub"><span class="trend ${s.trend}">${trendArrow(s.trend)}</span>${s.sub}</div>
      </div>`).join('');

    // revenue donut + legend
    C.donut($('#uRevenueDonut'), { data: U.revenueMix, colors:['var(--cat-1)','var(--cat-2)','var(--cat-3)','var(--cat-4)'] });
    $('#uRevenueLegend').innerHTML = U.revenueMix.map((d,i)=>`
      <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
        <span style="width:12px;height:12px;border-radius:3px;background:${cv(['var(--cat-1)','var(--cat-2)','var(--cat-3)','var(--cat-4)'][i])};flex:none"></span>
        <span style="flex:1"><b>${d.label}</b><br><span class="text-muted" style="font-size:.78rem">${d.note}</span></span>
        <b style="font-variant-numeric:tabular-nums">${d.value}%</b>
      </div>`).join('');

    // geography bars
    C.hbars($('#uGeo'), { data: U.geography.map(g=>({label:g.label,value:g.value})), max:100, color:'var(--ink)', suffix:'%', labelW:120 });

    // manpower line
    C.line($('#uManpowerLine'), {
      labels: U.manpowerTrend.years,
      series: [
        { name:'Meridian', data:U.manpowerTrend.company, color:'var(--ink)', emphasizeLast:true },
        { name:'Peer median', data:U.manpowerTrend.benchmark, color:'var(--grey-med)', dash:true }
      ]
    });
    $('#uManpowerLegend').innerHTML =
      `<span class="item"><span class="swatch" style="background:${cv('var(--ink)')}"></span>Meridian</span>
       <span class="item"><span class="swatch dash"></span>Peer median</span>`;

    // headcount
    C.hbars($('#uHeadcount'), { data: U.headcount, color:'var(--ink-2)', labelW:150 });

    // industry challenge cards
    $('#uIndustryCards').innerHTML = U.industryChallenges.map(c=>`
      <div class="card hoverable">
        <div class="card-icon">${icon(c.icon)}</div>
        <h3>${c.title}</h3>
        <p>${c.text}</p>
        <div style="margin-top:14px">${srcTag(c.source)}</div>
      </div>`).join('');

    renderContextDependent();
  }

  // Re-rendered whenever meeting notes change; never touches the numeric tiles.
  function renderContextDependent() {
    const U = D.understanding;
    const flagged = new Set(ctxResult ? ctxResult.themes : []);
    $('#uClientCards').innerHTML = U.clientChallenges.map(c=>{
      const isFlag = flagged.has(c.theme);
      return `<div class="card hoverable ${isFlag?'flagged':''}">
        ${isFlag?'<span class="flag-tag">◆ Raised in your notes</span>':''}
        <h3>${c.title}</h3>
        <p>${c.text}</p>
        <div style="margin-top:14px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${srcTag(c.source)}<span class="chip">${c.tag}</span></div>
      </div>`;
    }).join('');

    // voices — use quotes captured from your notes when available
    const voices = (ctxResult && ctxResult.voices.length) ? ctxResult.voices : U.voices;
    $('#uVoices').innerHTML = voices.map(v=>`
      <div class="card" style="border-left:4px solid var(--ey-yellow)">
        <p style="font-size:1.15rem;font-weight:300;color:var(--ink);line-height:1.4">“${esc(v.quote)}”</p>
        <div style="margin-top:14px"><b>${esc(v.who)}</b><br><span class="text-muted" style="font-size:.82rem">${esc(v.ctx)}</span></div>
      </div>`).join('');

    renderContextUI();

    // sources
    $('#uSources').innerHTML = U.sources.map(s=>`
      <div class="card" style="display:flex;gap:14px;align-items:flex-start">
        <div class="card-icon" style="margin:0;flex:none">${icon(s.type)}</div>
        <div><b>${s.label}</b><br><span class="text-muted" style="font-size:.82rem">${s.detail}</span></div>
      </div>`).join('');
  }

  /* ---- Meeting-notes context UI (CTA / banner + generated insights) ------ */
  function insightCard(i) {
    return `<div class="insight-card" style="--ic:${cv(i.color)}">
      <div class="ic-top">
        <span class="ic-dot"></span>
        <span class="ic-label">${esc(i.label)}</span>
        <span class="ic-stake">₹${i.stake} Cr at stake</span>
      </div>
      ${i.heard ? `<div class="ic-heard">“${esc(i.heard)}”</div>` : ``}
      <div class="ic-evidence">
        <span class="ic-ev-k">What the numbers show</span>
        <div class="ic-ev-v">${esc(i.metricName)}: <b>${esc(i.metricCur)}</b> <span class="text-muted">(peer ${esc(i.metricBench)})</span></div>
        <div class="ic-sum">${esc(i.summary)}</div>
      </div>
    </div>`;
  }

  function renderContextUI() {
    const cta = $('#uContextCta'), ins = $('#uInsights');
    if (!cta || !ins) return;
    if (!ctxResult) {
      cta.className = 'context-cta reveal in';
      cta.innerHTML = `
        <div class="cc-icon">${icon('notes',22)}</div>
        <div class="cc-text"><b>Make this yours.</b> Paste notes from your client conversations and we'll surface insights from the numbers — connecting what you heard to the diagnostic. No figures change; the notes only shape the emphasis.</div>
        <button class="preset-btn primary" id="openNotesBtn" type="button">Add meeting notes</button>`;
      ins.innerHTML = '';
    } else {
      const n = ctxResult.insights.length;
      cta.className = 'context-banner reveal in';
      cta.innerHTML = `
        <div class="cb-left">
          <span class="badge">◆ Tuned from your notes</span>
          <span class="cb-txt">${n} theme${n===1?'':'s'} connected to the numbers · ${ctxResult.quotesCount} quote${ctxResult.quotesCount===1?'':'s'} captured — figures unchanged</span>
        </div>
        <div class="cb-actions">
          <button class="preset-btn" id="editNotesBtn" type="button">Edit notes</button>
          <button class="preset-btn ghost" id="resetNotesBtn" type="button">Reset to demo</button>
        </div>`;
      ins.innerHTML = n ? `
        <div class="insights-head">
          <div class="yellow-rule"></div>
          <h3>Insights from your conversations</h3>
          <p class="text-sec">What your team told us, connected to what the diagnostic already shows — ordered by value at stake. The numbers are unchanged; your notes decide the emphasis.</p>
        </div>
        <div class="grid g3">${ctxResult.insights.map(insightCard).join('')}</div>` : '';
    }
    cta.classList.add('in'); ins.classList.add('in'); // injected content is always visible
    bindContextButtons();
  }

  function bindContextButtons() {
    const open = $('#openNotesBtn'), edit = $('#editNotesBtn'), reset = $('#resetNotesBtn');
    if (open) open.onclick = openNotesModal;
    if (edit) edit.onclick = openNotesModal;
    if (reset) reset.onclick = () => applyNotesText('');
  }

  /* ---- Modal --------------------------------------------------------- */
  function openNotesModal() {
    const m = $('#notesModal'); if (!m) return;
    $('#notesInput').value = appliedNotes || '';
    updateNotesPreview();
    m.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#notesInput').focus(), 30);
  }
  function closeNotesModal() {
    const m = $('#notesModal'); if (!m) return;
    m.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }
  function updateNotesPreview() {
    const box = $('#detectPreview'); if (!box) return;
    const txt = $('#notesInput').value;
    const r = window.EYContext ? window.EYContext.derive(txt) : { insights: [], quotesCount: 0 };
    if (!txt.trim()) {
      box.innerHTML = `<span class="dp-empty">Paste notes above — detected themes and captured quotes will appear here as you type.</span>`;
      return;
    }
    box.innerHTML = `
      <div class="dp-title">Detected from your notes</div>
      <div class="dp-chips">${
        r.insights.length
          ? r.insights.map(i => `<span class="dchip" style="--ic:${cv(i.color)}"><b>${esc(i.label)}</b> ₹${i.stake} Cr</span>`).join('')
          : `<span class="dp-empty">No themes matched yet — try mentioning cost, layers, attrition, integration, digital or succession.</span>`
      }</div>
      <div class="dp-meta">${r.insights.length} theme${r.insights.length===1?'':'s'} · ${r.quotesCount} quote${r.quotesCount===1?'':'s'} → will generate ${r.insights.length} insight${r.insights.length===1?'':'s'}</div>`;
  }
  function applyNotesText(txt) {
    appliedNotes = (txt && txt.trim()) ? txt : null;
    try {
      if (appliedNotes) localStorage.setItem('ey_notes', appliedNotes);
      else localStorage.removeItem('ey_notes');
    } catch (e) {}
    recomputeCtx();
    renderContextDependent(); // only the context parts; numeric tiles untouched
    closeNotesModal();
    const anchor = document.getElementById('understanding-challenges');
    if (anchor) window.scrollTo({ top: anchor.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' });
  }
  function setupNotesModal() {
    const m = $('#notesModal'); if (!m) return;
    $('#notesCloseBtn').onclick = closeNotesModal;
    $('#cancelNotesBtn').onclick = closeNotesModal;
    $('#applyNotesBtn').onclick = () => applyNotesText($('#notesInput').value);
    $('#resetAllBtn').onclick = () => applyNotesText('');
    $('#loadExampleBtn').onclick = () => { $('#notesInput').value = (D.understanding.exampleNotes || ''); updateNotesPreview(); };
    $('#notesInput').addEventListener('input', updateNotesPreview);
    m.addEventListener('click', (e) => { if (e.target === m) closeNotesModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !m.hasAttribute('hidden')) closeNotesModal(); });
  }

  /* ==================================================================== */
  /*  SECTION 2 · WHY EY                                                  */
  /* ==================================================================== */
  function renderWhyEy() {
    const W = D.whyEy;
    $('#whyLead').textContent = W.lead;
    $('#whyStats').innerHTML = W.stats.map(s=>`
      <div class="stat accent">
        <div class="stat-val"><b>${cu(s.value,{suffix:s.suffix||''})}</b></div>
        <div class="stat-label">${s.label}</div>
      </div>`).join('');
    $('#whyDiff').innerHTML = W.differentiators.map((d,i)=>`
      <div class="card hoverable">
        <div class="section-num" style="font-size:2.4rem;color:var(--grey-light);line-height:1;margin-bottom:10px">0${i+1}</div>
        <h3>${d.title}</h3><p>${d.text}</p>
      </div>`).join('');
    $('#whyCases').innerHTML = W.cases.map(c=>`
      <div class="case">
        <div class="case-top">
          <div class="case-sector">${c.sector}</div>
          <div class="case-line"><span class="k">Challenge</span>${c.challenge}</div>
          <div class="case-line"><span class="k">What we did</span>${c.approach}</div>
        </div>
        <div class="case-impacts">
          ${c.impacts.map(im=>`<div class="impact"><div class="iv">${im.value}</div><div class="il">${im.label}</div></div>`).join('')}
        </div>
      </div>`).join('');
    $('#whyTeam').innerHTML = W.team.map(m=>{
      const initials = m.name.split(' ').map(x=>x[0]).join('').slice(0,2);
      return `<div class="member"><div class="avatar">${initials}</div>
        <div class="m-name">${m.name}</div><div class="m-role">${m.role}</div><div class="m-exp">${m.exp}</div></div>`;
    }).join('');
    $('#whyRecognition').innerHTML = `<div class="eyebrow" style="margin-bottom:14px">Recognition &amp; reach</div>` +
      W.recognition.map(r=>`<div style="display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--border)">
        <span style="color:var(--ink);flex:none">${icon('check',18)}</span><span>${r}</span></div>`).join('');
  }

  /* ==================================================================== */
  /*  SECTION 3 · COMPASS (interactive)                                   */
  /* ==================================================================== */
  const CO = D.compass;
  const dims = CO.dimensions;
  let state = { target: {}, showBench: true, active: null };
  dims.forEach(d => state.target[d.key] = d.target); // start on EY-recommended

  const mean = arr => arr.reduce((a,b)=>a+b,0)/arr.length;
  const bandFor = v => CO.bands.find(b => v >= b.min && v < b.max) || CO.bands[CO.bands.length-1];
  const currentIndex = Math.round(mean(dims.map(d=>d.current)));
  const benchIndex = Math.round(mean(dims.map(d=>d.benchmark)));

  function vasFor(d) {
    const t = state.target[d.key];
    const frac = (t - d.current) / (d.target - d.current);
    return Math.max(0, Math.min(1.3, frac)) * d.value;
  }
  function totalVas() { return dims.reduce((a,d)=>a+vasFor(d),0); }
  function targetIndex() { return Math.round(mean(dims.map(d=>state.target[d.key]))); }

  function renderCompassStatic() {
    // priority bubble (static)
    C.bubble($('#compassPriority'), {
      data: CO.priority.map(p => { const d = dims.find(x=>x.key===p.key); return { x:p.x, y:p.y, value:d.value, color:d.color, short:d.short.split(' ')[0], label:d.label, note:p.note }; })
    });
    // legend for radar
    $('#compassLegend').innerHTML =
      `<span class="item"><span class="swatch" style="background:${cv('var(--ink)')}"></span>Current</span>
       <span class="item legend-bench"><span class="swatch dash"></span>Peer median</span>
       <span class="item"><span class="swatch" style="background:${cv('var(--ey-yellow)')}"></span>Target (drag to change)</span>`;
    // radar data table (accessible fallback)
    $('#radarTable').innerHTML = `<table class="data-table"><thead><tr><th>Dimension</th><th class="num">Current</th><th class="num">Peer</th><th class="num">Target</th></tr></thead><tbody>`+
      dims.map(d=>`<tr><td>${d.label}</td><td class="num">${d.current}</td><td class="num">${d.benchmark}</td><td class="num" id="tt-${d.key}">${state.target[d.key]}</td></tr>`).join('')+`</tbody></table>`;
    // presets
    const presets = [
      { id:'current', label:'Current state' },
      { id:'peers', label:'Match peers' },
      { id:'ey', label:'EY recommended target' },
      { id:'stretch', label:'Stretch · leading' }
    ];
    $('#compassPresets').innerHTML = presets.map(p=>`<button class="preset-btn" data-preset="${p.id}"><span class="kdot"></span>${p.label}</button>`).join('') +
      `<button class="preset-btn toggle-btn" id="benchToggle"><span class="kdot"></span>Peer overlay: on</button>`;
    $$('#compassPresets [data-preset]').forEach(b => b.addEventListener('click', () => applyPreset(b.dataset.preset)));
    $('#benchToggle').addEventListener('click', () => { state.showBench = !state.showBench; $('#benchToggle').innerHTML = `<span class="kdot"></span>Peer overlay: ${state.showBench?'on':'off'}`; $('#benchToggle').classList.toggle('active', state.showBench); document.querySelectorAll('.legend-bench').forEach(e=>e.style.display=state.showBench?'':'none'); redrawRadar(); redrawGauge(); });
    $('#benchToggle').classList.add('active');

    // dimension sliders
    $('#compassDims').innerHTML = dims.map(d=>{
      const benchPct = Math.max(0, (d.benchmark - d.current) / (100 - d.current) * 100);
      return `<div class="dim-row" data-key="${d.key}">
        <div class="dim-top">
          <span class="dim-swatch" style="background:${cv(d.color)}"></span>
          <span class="dim-name" data-open="${d.key}">${d.short}</span>
          <span class="dim-vals"><span class="cur">now ${d.current}</span><span class="arrow">→</span><span class="tgt" data-tgt="${d.key}">${state.target[d.key]}</span></span>
        </div>
        <div class="slider-track">
          <input type="range" class="ey-range" min="${d.current}" max="100" step="1" value="${state.target[d.key]}" data-slider="${d.key}" aria-label="Target for ${d.label}">
          <span class="mk bench" style="left:${benchPct}%"></span>
          <span class="mk-label" style="left:${benchPct}%">peer ${d.benchmark}</span>
        </div>
        <div class="dim-value-at-stake" data-vas="${d.key}"></div>
      </div>`;
    }).join('');
    $$('#compassDims [data-slider]').forEach(sl => {
      sl.addEventListener('input', () => {
        state.target[sl.dataset.slider] = +sl.value;
        clearPresetActive();
        scheduleRedraw();
      });
    });
    $$('#compassDims [data-open]').forEach(n => n.addEventListener('click', () => openDetail(n.dataset.open, true)));
  }

  function clearPresetActive(){ $$('#compassPresets [data-preset]').forEach(b=>b.classList.remove('active')); }

  function applyPreset(id) {
    dims.forEach(d => {
      if (id==='current') state.target[d.key] = d.current;
      else if (id==='peers') state.target[d.key] = Math.max(d.current, d.benchmark);
      else if (id==='ey') state.target[d.key] = d.target;
      else if (id==='stretch') state.target[d.key] = Math.max(d.target, 86);
    });
    clearPresetActive();
    $(`#compassPresets [data-preset="${id}"]`).classList.add('active');
    // sync sliders
    $$('#compassDims [data-slider]').forEach(sl => sl.value = state.target[sl.dataset.slider]);
    redrawAll(true);
  }

  let rafPending = false;
  function scheduleRedraw(){ if(rafPending) return; rafPending=true; requestAnimationFrame(()=>{ rafPending=false; redrawAll(false); }); }

  function redrawRadar() {
    C.radar($('#compassRadar'), {
      dims: dims,
      current: dims.map(d=>d.current),
      benchmark: dims.map(d=>d.benchmark),
      target: dims.map(d=>state.target[d.key]),
      showBench: state.showBench
    });
  }
  function redrawGauge() {
    const idx = targetIndex(), b = bandFor(idx);
    C.gauge($('#compassGauge'), { value: idx, benchmark: state.showBench?benchIndex:null, bands: CO.bands, color: cv(b.color) });
    $('#gaugeScore').innerHTML = `<b>${idx}</b><span style="font-size:1.2rem;color:var(--grey-med)">/100</span>`;
    const bandEl = $('#gaugeBand'); bandEl.textContent = b.label; bandEl.style.background = cv(b.color)+'22'; bandEl.style.color = cv(b.color);
    const delta = idx - currentIndex;
    $('#gaugeDelta').innerHTML = delta===0 ? `Current baseline · <b>${currentIndex}</b>` : `<b style="color:${cv('var(--ey-green)')}">▲ ${delta}</b> vs current baseline (${currentIndex})`;
  }
  function redrawBench() {
    C.benchBars($('#compassBench'), { data: dims.map(d=>({ label:d.short, current:d.current, benchmark:d.benchmark, target:state.target[d.key], color:d.color })) });
  }
  function redrawDimValues() {
    dims.forEach(d => {
      const tgtEl = $(`[data-tgt="${d.key}"]`); if (tgtEl) tgtEl.textContent = state.target[d.key];
      const ttEl = $(`#tt-${d.key}`); if (ttEl) ttEl.textContent = state.target[d.key];
      const vas = vasFor(d);
      const vasEl = $(`[data-vas="${d.key}"]`);
      if (vasEl) vasEl.innerHTML = `Value at stake: <b>₹${Math.round(vas)} Cr</b> <span style="color:var(--grey-light)">of ₹${d.value} Cr</span>`;
    });
  }
  function redrawVas(animate) {
    const total = Math.round(totalVas());
    const numEl = $('#vasNum');
    if (numEl && !animate) { // light update while dragging — avoids rebuild/flicker
      numEl.textContent = total;
      const idxEl = $('#vasIdx'); if (idxEl) idxEl.textContent = targetIndex();
      return;
    }
    $('#compassVas').innerHTML = `<div class="spectrum"></div>
      <div class="vas-num">₹<b id="vasNum">${animate?0:total}</b> Cr</div>
      <div class="vas-cap"><b>Total value at stake</b> at the ambition you've set — across structure, cost, talent, operating model and digital.</div>
      <div style="margin-left:auto;text-align:right"><div style="font-size:.72rem;color:rgba(255,255,255,.55);letter-spacing:.1em;text-transform:uppercase">Health index</div><div style="font-size:1.6rem;font-weight:600">${currentIndex} → <span id="vasIdx" style="color:var(--ey-yellow)">${targetIndex()}</span></div></div>`;
    if (animate) C.countUp($('#vasNum'), total, { dur: 900 });
  }
  function redrawAll(animate) { redrawRadar(); redrawGauge(); redrawBench(); redrawDimValues(); redrawVas(animate); }

  function openDetail(key, doScroll) {
    const d = dims.find(x=>x.key===key);
    state.active = key;
    const b = bandFor(d.current);
    $('#compassDetail').innerHTML = `
      <div class="dim-detail reveal in">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px">
          <span class="dim-swatch" style="width:14px;height:14px;background:${cv(d.color)}"></span>
          <h4 style="margin:0">${d.label}</h4>
          <span class="gauge-band" style="background:${cv(b.color)}22;color:${cv(b.color)};margin:0">${b.label} · ${d.current}/100</span>
          <span class="chip" style="margin-left:auto">Value at stake ₹${d.value} Cr</span>
        </div>
        <p class="text-sec" style="margin:6px 0 14px">${d.summary}</p>
        <div class="metric-row"><span class="mname" style="font-weight:600;color:var(--ink)">Underlying metric</span><span class="mhead">Current</span><span class="mhead">Peer</span><span class="mhead">Target</span></div>
        ${d.metrics.map(m=>`<div class="metric-row"><span class="mname">${m.name}</span><span class="mval">${m.cur}</span><span class="mval" style="color:var(--grey-med)">${m.bench}</span><span class="mval tgt" style="color:${cv('var(--ink)')}">${m.tgt}</span></div>`).join('')}
      </div>`;
    if (doScroll) $('#compassDetail').scrollIntoView({ behavior:'smooth', block:'nearest' });
  }

  function renderCompass() {
    renderCompassStatic();
    // default active preset = EY recommended
    $(`#compassPresets [data-preset="ey"]`).classList.add('active');
    redrawAll(false);
    openDetail('cost', false); // open the flagship dimension by default (no scroll on load)
  }

  /* ==================================================================== */
  /*  SECTION 4 · APPROACH                                                */
  /* ==================================================================== */
  function renderApproach() {
    const A = D.approach;
    $('#apLead').textContent = A.lead;
    $('#apPrinciples').innerHTML = A.principles.map((p,i)=>`
      <div class="card hoverable"><div class="card-icon" style="background:var(--ink);color:#fff">${icon('check',20)}</div>
      <h3>${p.title}</h3><p>${p.text}</p></div>`).join('');
    $('#apPhases').innerHTML = A.phases.map(p=>`
      <div class="phase" style="--bar:${cv(p.color)}">
        <div class="p-no">${p.no}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-weeks">${p.weeks}</div>
        <ul>${p.activities.map(a=>`<li>${a}</li>`).join('')}</ul>
        <div class="p-deliv"><span class="k">Key deliverable</span><span class="v">${p.deliverable}</span></div>
      </div>`).join('');
    C.gantt($('#apGantt'), { phases: A.phases, totalWeeks: A.totalWeeks });
    C.area($('#apValueCurve'), { labels: A.valueCurve.quarters, data: A.valueCurve.cumulative });
    $('#apGov').innerHTML = `<thead><tr><th>Forum</th><th>Who</th><th>Cadence</th><th>Role</th></tr></thead><tbody>`+
      A.governance.map(g=>`<tr><td>${g.level}</td><td>${g.who}</td><td><span class="cad">${g.cadence}</span></td><td class="text-sec">${g.role}</td></tr>`).join('')+`</tbody>`;
    $('#apDeliverables').innerHTML = A.deliverables.map(d=>`
      <div class="deliv-item"><span class="tick">${icon('check',13)}</span><span>${d}</span></div>`).join('');
  }

  /* ==================================================================== */
  /*  NAV · SCROLLSPY · REVEAL · COUNTUP                                  */
  /* ==================================================================== */
  function setupNav() {
    const sections = ['understanding','why-ey','compass','approach'];
    const links = $$('.nav-link');
    const prog = $('#navProgress');
    function onScroll() {
      const sc = window.scrollY, dh = document.body.scrollHeight - window.innerHeight;
      prog.style.width = Math.min(100, sc/dh*100) + '%';
      let active = sections[0];
      sections.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 120) active = id; });
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#'+active));
      $('#nav').style.boxShadow = sc > 20 ? 'var(--shadow-sm)' : 'none';
    }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
  }

  function setupReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin:'0px 0px -40px 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  }

  function setupCountups() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const n = e.target;
        C.countUp(n, +n.dataset.target, { decimals:+n.dataset.decimals||0, prefix:n.dataset.prefix||'', suffix:n.dataset.suffix||'' });
        io.unobserve(n);
      });
    }, { threshold: 0.6 });
    $$('.countup').forEach(n => io.observe(n));
  }

  function setupTables() {
    $$('.table-toggle').forEach(btn => btn.addEventListener('click', () => {
      const t = document.getElementById(btn.dataset.table);
      const show = t.hasAttribute('hidden');
      if (show) t.removeAttribute('hidden'); else t.setAttribute('hidden','');
      btn.textContent = show ? 'Hide data table' : 'Show data table';
    }));
  }

  function setupRibbon() {
    $('#ribbonClose').addEventListener('click', () => $('#demoRibbon').classList.add('hide'));
  }

  /* ==================================================================== */
  /*  INIT                                                                */
  /* ==================================================================== */
  function init() {
    // restore any previously applied meeting notes (persists across reloads)
    try { const saved = localStorage.getItem('ey_notes'); if (saved) { appliedNotes = saved; recomputeCtx(); } } catch (e) {}
    renderHero();
    renderUnderstanding();
    renderWhyEy();
    renderCompass();
    renderApproach();
    setupNav();
    setupReveal();
    setupCountups();
    setupTables();
    setupRibbon();
    setupNotesModal();
    // hide tooltip on scroll
    window.addEventListener('scroll', () => C.ttHide(), { passive:true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
