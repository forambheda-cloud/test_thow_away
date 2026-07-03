/* ============================================================================
   EY Strategy Proposal — SVG chart library (dependency-free)
   Every chart: thin marks, recessive grid, ink text tokens (never series color),
   a hover tooltip, a legend for >=2 series, and an accessible table fallback.
   ========================================================================== */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const EYCharts = {};

  /* ---- shared tooltip -------------------------------------------------- */
  let tt;
  function ttEl() {
    if (!tt) { tt = document.createElement("div"); tt.className = "tt"; document.body.appendChild(tt); }
    return tt;
  }
  function ttShow(html, x, y) {
    const el = ttEl(); el.innerHTML = html; el.classList.add("show");
    const r = el.getBoundingClientRect();
    let left = x + 14, top = y - r.height - 12;
    if (left + r.width > window.innerWidth - 10) left = x - r.width - 14;
    if (top < 10) top = y + 18;
    el.style.left = left + "px"; el.style.top = top + "px";
  }
  function ttHide() { if (tt) tt.classList.remove("show"); }
  EYCharts.ttHide = ttHide;

  /* ---- helpers --------------------------------------------------------- */
  function el(tag, attrs, kids) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (kids) (Array.isArray(kids) ? kids : [kids]).forEach(c => n.appendChild(c));
    return n;
  }
  function svgRoot(w, h) {
    return el("svg", { viewBox: `0 0 ${w} ${h}`, class: "chart-svg", role: "img", preserveAspectRatio: "xMidYMid meet" });
  }
  function fmt(n, d) { return Number(n).toLocaleString("en-IN", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function cssVar(v) {
    const m = /var\((--[\w-]+)\)/.exec(v);
    if (m) return getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || v;
    return v;
  }
  EYCharts.cssVar = cssVar;
  function polar(cx, cy, r, angleDeg) {
    const a = (angleDeg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  /* =====================================================================
     RADAR — current (fill) vs benchmark (grey dashed) vs target (yellow)
     ===================================================================== */
  EYCharts.radar = function (container, cfg) {
    container.innerHTML = "";
    const size = 460, cx = size / 2, cy = size / 2 + 6, R = 158;
    const dims = cfg.dims, n = dims.length;
    const svg = svgRoot(size, size + 20);
    const rings = [20, 40, 60, 80, 100];

    // grid rings
    rings.forEach(rv => {
      const pts = dims.map((_, i) => {
        const p = polar(cx, cy, R * rv / 100, i * 360 / n);
        return `${p.x},${p.y}`;
      }).join(" ");
      svg.appendChild(el("polygon", { points: pts, fill: "none", class: "grid-line" + (rv === 100 ? " strong" : ""), "stroke-linejoin": "round" }));
    });
    // spokes + axis labels
    dims.forEach((d, i) => {
      const p = polar(cx, cy, R, i * 360 / n);
      svg.appendChild(el("line", { x1: cx, y1: cy, x2: p.x, y2: p.y, class: "grid-line" }));
      const lp = polar(cx, cy, R + 26, i * 360 / n);
      const anchor = Math.abs(lp.x - cx) < 20 ? "middle" : (lp.x > cx ? "start" : "end");
      const words = d.short.split(" ");
      const t = el("text", { x: lp.x, y: lp.y, "text-anchor": anchor, class: "tick-text", "font-weight": "600", "dominant-baseline": "middle" });
      // wrap up to 2 lines
      const line1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
      const line2 = words.slice(Math.ceil(words.length / 2)).join(" ");
      t.appendChild(el("tspan", { x: lp.x, dy: line2 ? "-0.4em" : "0" }, document.createTextNode(line1)));
      if (line2) t.appendChild(el("tspan", { x: lp.x, dy: "1.1em" }, document.createTextNode(line2)));
      svg.appendChild(t);
    });

    function poly(vals, opts) {
      const pts = vals.map((v, i) => { const p = polar(cx, cy, R * v / 100, i * 360 / n); return `${p.x},${p.y}`; }).join(" ");
      return el("polygon", Object.assign({ points: pts, "stroke-linejoin": "round" }, opts));
    }

    // benchmark (structure grey, dashed, drawn first/behind)
    if (cfg.showBench) {
      svg.appendChild(poly(cfg.benchmark, { fill: "none", stroke: cssVar("var(--c-muted)"), "stroke-width": 2, "stroke-dasharray": "5 5" }));
    }
    // current (ink fill)
    svg.appendChild(poly(cfg.current, { fill: cssVar("var(--c-fg)"), "fill-opacity": .12, stroke: cssVar("var(--c-fg)"), "stroke-width": 2 }));
    // target (yellow — the emphasis)
    svg.appendChild(poly(cfg.target, { fill: cssVar("var(--ey-yellow)"), "fill-opacity": .16, stroke: cssVar("var(--ey-yellow)"), "stroke-width": 2.5 }));

    // markers + hover hit points
    dims.forEach((d, i) => {
      const ang = i * 360 / n;
      const pc = polar(cx, cy, R * cfg.current[i] / 100, ang);
      const ptg = polar(cx, cy, R * cfg.target[i] / 100, ang);
      svg.appendChild(el("circle", { cx: pc.x, cy: pc.y, r: 3.5, fill: cssVar("var(--c-fg)") }));
      svg.appendChild(el("circle", { cx: ptg.x, cy: ptg.y, r: 4, fill: cssVar("var(--ey-yellow)"), stroke: cssVar("var(--c-fg)"), "stroke-width": 1 }));
      // large invisible hit target along the spoke
      const hit = polar(cx, cy, R, ang);
      const c = el("circle", { cx: hit.x, cy: hit.y, r: 22, fill: "transparent", style: "cursor:pointer" });
      c.addEventListener("mousemove", (e) => {
        ttShow(`<div class="tt-title">${d.label}</div>
          <div class="tt-row"><span class="sw" style="background:${cssVar('var(--c-fg)')}"></span>Current<b>${cfg.current[i]}</b></div>
          ${cfg.showBench ? `<div class="tt-row"><span class="sw" style="background:${cssVar('var(--c-muted)')}"></span>Peer median<b>${cfg.benchmark[i]}</b></div>` : ``}
          <div class="tt-row"><span class="sw" style="background:${cssVar('var(--ey-yellow)')}"></span>Target<b>${cfg.target[i]}</b></div>`, e.clientX, e.clientY);
      });
      c.addEventListener("mouseleave", ttHide);
      svg.appendChild(c);
    });

    container.appendChild(svg);
  };

  /* =====================================================================
     GAUGE — Org Health Index (270° arc)
     ===================================================================== */
  function arcPath(cx, cy, r, startDeg, endDeg) {
    const s = polar(cx, cy, r, startDeg), e = polar(cx, cy, r, endDeg);
    const large = ((endDeg - startDeg) % 360 + 360) % 360 > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  }
  const G_START = -135, G_END = 135, G_SPAN = 270;
  function gAngle(v) { return G_START + (v / 100) * G_SPAN; }

  EYCharts.gauge = function (container, cfg) {
    container.innerHTML = "";
    const w = 300, h = 240, cx = w / 2, cy = 128, r = 100;
    const svg = svgRoot(w, h);
    // track
    svg.appendChild(el("path", { d: arcPath(cx, cy, r, G_START, G_END), fill: "none", stroke: cssVar("var(--c-track)"), "stroke-width": 16, "stroke-linecap": "round" }));
    // band ticks
    (cfg.bands || []).forEach(b => {
      if (b.min === 0) return;
      const p = polar(cx, cy, r + 12, gAngle(b.min));
      const p2 = polar(cx, cy, r - 12, gAngle(b.min));
      svg.appendChild(el("line", { x1: p.x, y1: p.y, x2: p2.x, y2: p2.y, stroke: cssVar("var(--grey-light)"), "stroke-width": 1.5 }));
    });
    // value arc
    const bandColor = cfg.color || cssVar("var(--ey-blue)");
    svg.appendChild(el("path", { d: arcPath(cx, cy, r, G_START, gAngle(cfg.value)), fill: "none", stroke: bandColor, "stroke-width": 16, "stroke-linecap": "round", style: "transition:none" }));
    // benchmark marker (peer median)
    if (cfg.benchmark != null) {
      const pb = polar(cx, cy, r + 15, gAngle(cfg.benchmark));
      const pb2 = polar(cx, cy, r - 15, gAngle(cfg.benchmark));
      svg.appendChild(el("line", { x1: pb.x, y1: pb.y, x2: pb2.x, y2: pb2.y, stroke: cssVar("var(--c-fg)"), "stroke-width": 2, "stroke-dasharray": "3 3" }));
      const lb = polar(cx, cy, r + 26, gAngle(cfg.benchmark));
      svg.appendChild(el("text", { x: lb.x, y: lb.y, class: "tick-text", "text-anchor": "middle", "dominant-baseline": "middle", "font-size": "9" }, document.createTextNode("peer " + cfg.benchmark)));
    }
    // needle dot at value
    const pv = polar(cx, cy, r, gAngle(cfg.value));
    svg.appendChild(el("circle", { cx: pv.x, cy: pv.y, r: 7, fill: "#fff", stroke: bandColor, "stroke-width": 3 }));
    container.appendChild(svg);
  };

  /* =====================================================================
     LINE — manpower cost % trend (company vs benchmark)
     ===================================================================== */
  EYCharts.line = function (container, cfg) {
    container.innerHTML = "";
    const w = 640, h = 300, m = { t: 20, r: 24, b: 40, l: 44 };
    const iw = w - m.l - m.r, ih = h - m.t - m.b;
    const svg = svgRoot(w, h);
    const all = cfg.series.flatMap(s => s.data);
    const ymin = Math.floor(Math.min(...all) - 1), ymax = Math.ceil(Math.max(...all) + 1);
    const xs = cfg.labels.map((_, i) => m.l + (cfg.labels.length === 1 ? iw / 2 : i * iw / (cfg.labels.length - 1)));
    const yFor = v => m.t + ih - (v - ymin) / (ymax - ymin) * ih;
    // gridlines + y labels
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const v = ymin + (ymax - ymin) * i / ticks, y = yFor(v);
      svg.appendChild(el("line", { x1: m.l, y1: y, x2: w - m.r, y2: y, class: "grid-line" }));
      svg.appendChild(el("text", { x: m.l - 8, y: y + 4, class: "tick-text", "text-anchor": "end" }, document.createTextNode(v.toFixed(1) + "%")));
    }
    // x labels
    cfg.labels.forEach((lb, i) => svg.appendChild(el("text", { x: xs[i], y: h - 14, class: "tick-text", "text-anchor": "middle" }, document.createTextNode(lb))));
    // series
    cfg.series.forEach(s => {
      const d = s.data.map((v, i) => `${i ? "L" : "M"} ${xs[i]} ${yFor(v)}`).join(" ");
      svg.appendChild(el("path", { d, fill: "none", stroke: cssVar(s.color), "stroke-width": s.dash ? 2 : 2.5, "stroke-dasharray": s.dash ? "6 5" : "", "stroke-linecap": "round", "stroke-linejoin": "round" }));
      s.data.forEach((v, i) => {
        const last = i === s.data.length - 1 && s.emphasizeLast;
        svg.appendChild(el("circle", { cx: xs[i], cy: yFor(v), r: last ? 6 : 3.5, fill: last ? cssVar("var(--ey-yellow)") : cssVar(s.color), stroke: last ? cssVar("var(--c-fg)") : "none", "stroke-width": last ? 1.5 : 0 }));
      });
      if (s.emphasizeLast) {
        const i = s.data.length - 1;
        svg.appendChild(el("text", { x: xs[i], y: yFor(s.data[i]) - 14, class: "value-text", "text-anchor": "middle", "font-weight": "700", "font-size": "13" }, document.createTextNode(s.data[i].toFixed(1) + "%")));
      }
    });
    // hover
    cfg.labels.forEach((lb, i) => {
      const band = el("rect", { x: xs[i] - iw / (cfg.labels.length) / 2, y: m.t, width: iw / cfg.labels.length, height: ih, fill: "transparent", style: "cursor:crosshair" });
      band.addEventListener("mousemove", (e) => {
        ttShow(`<div class="tt-title">${lb}</div>` + cfg.series.map(s =>
          `<div class="tt-row"><span class="sw" style="background:${cssVar(s.color)}"></span>${s.name}<b>${s.data[i].toFixed(1)}%</b></div>`).join(""), e.clientX, e.clientY);
      });
      band.addEventListener("mouseleave", ttHide);
      svg.appendChild(band);
    });
    container.appendChild(svg);
  };

  /* =====================================================================
     DONUT — revenue mix
     ===================================================================== */
  EYCharts.donut = function (container, cfg) {
    container.innerHTML = "";
    const w = 260, h = 260, cx = w / 2, cy = h / 2, r = 100, thick = 34;
    const svg = svgRoot(w, h);
    let acc = 0; const total = cfg.data.reduce((a, d) => a + d.value, 0);
    cfg.data.forEach((d, i) => {
      const a0 = acc / total * 360, a1 = (acc + d.value) / total * 360; acc += d.value;
      const gap = 2; // surface gap between segments
      const path = el("path", {
        d: arcPath(cx, cy, r - thick / 2, a0 + gap, a1 - gap),
        fill: "none", stroke: cssVar(cfg.colors[i % cfg.colors.length]), "stroke-width": thick, "stroke-linecap": "butt", style: "cursor:pointer"
      });
      path.addEventListener("mousemove", (e) => ttShow(`<div class="tt-title">${d.label}</div><div class="tt-row">Share<b>${d.value}%</b></div>${d.note ? `<div class="tt-row" style="color:rgba(255,255,255,.6)">${d.note}</div>` : ""}`, e.clientX, e.clientY));
      path.addEventListener("mouseleave", ttHide);
      svg.appendChild(path);
    });
    svg.appendChild(el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "value-text", "font-size": "13", fill: cssVar("var(--c-muted)") }, document.createTextNode("Revenue mix")));
    svg.appendChild(el("text", { x: cx, y: cy + 18, "text-anchor": "middle", class: "value-text", "font-size": "22", "font-weight": "600" }, document.createTextNode("FY25")));
    container.appendChild(svg);
  };

  /* =====================================================================
     HBARS — horizontal bars (single series, rounded data-end)
     ===================================================================== */
  EYCharts.hbars = function (container, cfg) {
    container.innerHTML = "";
    const rowH = 46, w = 560, m = { l: cfg.labelW || 170, r: 60, t: 6, b: 6 };
    const h = m.t + m.b + cfg.data.length * rowH;
    const iw = w - m.l - m.r;
    const max = cfg.max || Math.max(...cfg.data.map(d => d.value));
    const svg = svgRoot(w, h);
    cfg.data.forEach((d, i) => {
      const y = m.t + i * rowH + rowH / 2;
      const bw = Math.max(3, d.value / max * iw);
      svg.appendChild(el("text", { x: m.l - 12, y: y + 4, class: "tick-text", "text-anchor": "end", "font-size": "12.5" }, document.createTextNode(d.label)));
      svg.appendChild(el("rect", { x: m.l, y: y - 9, width: iw, height: 18, rx: 4, fill: cssVar("var(--c-track)") }));
      const bar = el("rect", { x: m.l, y: y - 9, width: bw, height: 18, rx: 4, fill: cssVar(d.color || cfg.color || "var(--c-fg)"), style: "cursor:pointer" });
      bar.addEventListener("mousemove", (e) => ttShow(`<div class="tt-title">${d.label}</div><div class="tt-row">${cfg.unit || ""}<b>${cfg.format ? cfg.format(d.value) : fmt(d.value)}</b></div>`, e.clientX, e.clientY));
      bar.addEventListener("mouseleave", ttHide);
      svg.appendChild(bar);
      svg.appendChild(el("text", { x: m.l + bw + 8, y: y + 4, class: "value-text", "font-size": "12.5", "font-weight": "600" }, document.createTextNode(cfg.format ? cfg.format(d.value) : fmt(d.value) + (cfg.suffix || ""))));
    });
    container.appendChild(svg);
  };

  /* =====================================================================
     BENCH BARS — current bar + peer marker + target marker per dimension
     ===================================================================== */
  EYCharts.benchBars = function (container, cfg) {
    container.innerHTML = "";
    const rowH = 54, w = 620, m = { l: 190, r: 40, t: 10, b: 10 };
    const h = m.t + m.b + cfg.data.length * rowH;
    const iw = w - m.l - m.r;
    const svg = svgRoot(w, h);
    cfg.data.forEach((d, i) => {
      const y = m.t + i * rowH + rowH / 2;
      svg.appendChild(el("text", { x: m.l - 12, y: y, class: "tick-text", "text-anchor": "end", "font-size": "12.5", "font-weight": "600", "dominant-baseline": "middle" }, document.createTextNode(d.label)));
      svg.appendChild(el("rect", { x: m.l, y: y - 8, width: iw, height: 16, rx: 4, fill: cssVar("var(--c-track)") }));
      // current
      svg.appendChild(el("rect", { x: m.l, y: y - 8, width: Math.max(3, d.current / 100 * iw), height: 16, rx: 4, fill: cssVar(d.color) }));
      // peer marker
      const bx = m.l + d.benchmark / 100 * iw;
      svg.appendChild(el("line", { x1: bx, y1: y - 13, x2: bx, y2: y + 13, stroke: cssVar("var(--c-muted)"), "stroke-width": 2, "stroke-dasharray": "3 2" }));
      // target marker (yellow)
      const tx = m.l + d.target / 100 * iw;
      svg.appendChild(el("line", { x1: tx, y1: y - 13, x2: tx, y2: y + 13, stroke: cssVar("var(--ey-yellow)"), "stroke-width": 3 }));
      svg.appendChild(el("circle", { cx: tx, cy: y - 13, r: 3, fill: cssVar("var(--ey-yellow)"), stroke: cssVar("var(--c-fg)"), "stroke-width": 1 }));
      // value label
      svg.appendChild(el("text", { x: m.l + iw + 8, y: y, class: "value-text", "font-size": "12", "font-weight": "700", "dominant-baseline": "middle" }, document.createTextNode(d.current)));
    });
    container.appendChild(svg);
  };

  /* =====================================================================
     BUBBLE — priority matrix (impact vs ease)
     ===================================================================== */
  EYCharts.bubble = function (container, cfg) {
    container.innerHTML = "";
    const w = 620, h = 460, m = { t: 30, r: 30, b: 50, l: 56 };
    const iw = w - m.l - m.r, ih = h - m.t - m.b;
    const svg = svgRoot(w, h);
    const X = x => m.l + x / 100 * iw, Y = y => m.t + ih - y / 100 * ih;
    // quadrant fills
    svg.appendChild(el("rect", { x: X(50), y: m.t, width: iw / 2, height: ih / 2, fill: cssVar("var(--ey-yellow)"), "fill-opacity": .08 }));
    // quadrant lines
    svg.appendChild(el("line", { x1: X(50), y1: m.t, x2: X(50), y2: m.t + ih, class: "grid-line strong" }));
    svg.appendChild(el("line", { x1: m.l, y1: Y(50), x2: m.l + iw, y2: Y(50), class: "grid-line strong" }));
    // axis labels
    svg.appendChild(el("text", { x: m.l + iw / 2, y: h - 12, class: "axis-label", "text-anchor": "middle", "font-weight": "600" }, document.createTextNode("Ease of implementation  →")));
    const yl = el("text", { x: 16, y: m.t + ih / 2, class: "axis-label", "text-anchor": "middle", "font-weight": "600", transform: `rotate(-90 16 ${m.t + ih / 2})` }, document.createTextNode("Value at stake  →"));
    svg.appendChild(yl);
    // quadrant captions
    const caps = [["Quick wins", X(75), Y(96)], ["Big bets", X(25), Y(96)], ["Fill-ins", X(75), Y(6)], ["Structural plays", X(25), Y(6)]];
    caps.forEach(([t, x, y]) => svg.appendChild(el("text", { x, y, class: "tick-text", "text-anchor": "middle", "font-size": "10.5", "font-weight": "600", fill: cssVar("var(--grey-light)"), "letter-spacing": ".04em" }, document.createTextNode(t.toUpperCase()))));
    // bubbles
    cfg.data.forEach(d => {
      const rr = 16 + Math.sqrt(d.value) * 3.2;
      const g = el("g", { style: "cursor:pointer" });
      g.appendChild(el("circle", { cx: X(d.x), cy: Y(d.y), r: rr, fill: cssVar(d.color), "fill-opacity": .18, stroke: cssVar(d.color), "stroke-width": 2 }));
      g.appendChild(el("text", { x: X(d.x), y: Y(d.y) - 2, "text-anchor": "middle", class: "value-text", "font-size": "11", "font-weight": "700", "dominant-baseline": "middle" }, document.createTextNode(d.short)));
      g.appendChild(el("text", { x: X(d.x), y: Y(d.y) + 12, "text-anchor": "middle", class: "tick-text", "font-size": "9.5", "dominant-baseline": "middle" }, document.createTextNode("₹" + d.value + " Cr")));
      g.addEventListener("mousemove", (e) => ttShow(`<div class="tt-title">${d.label}</div><div class="tt-row">Value at stake<b>₹${d.value} Cr</b></div><div class="tt-row">${d.note}</div>`, e.clientX, e.clientY));
      g.addEventListener("mouseleave", ttHide);
      svg.appendChild(g);
    });
    container.appendChild(svg);
  };

  /* =====================================================================
     AREA — cumulative value capture curve
     ===================================================================== */
  EYCharts.area = function (container, cfg) {
    container.innerHTML = "";
    const w = 640, h = 300, m = { t: 24, r: 30, b: 40, l: 50 };
    const iw = w - m.l - m.r, ih = h - m.t - m.b;
    const svg = svgRoot(w, h);
    const max = Math.ceil(Math.max(...cfg.data) / 50) * 50;
    const xs = cfg.labels.map((_, i) => m.l + i * iw / (cfg.labels.length - 1));
    const yFor = v => m.t + ih - v / max * ih;
    // gradient
    const defs = el("defs");
    const grad = el("linearGradient", { id: "vcap", x1: "0", y1: "0", x2: "0", y2: "1" });
    grad.appendChild(el("stop", { offset: "0", "stop-color": cssVar("var(--ey-yellow)"), "stop-opacity": ".45" }));
    grad.appendChild(el("stop", { offset: "1", "stop-color": cssVar("var(--ey-yellow)"), "stop-opacity": "0" }));
    defs.appendChild(grad); svg.appendChild(defs);
    // gridlines
    for (let i = 0; i <= 4; i++) {
      const v = max * i / 4, y = yFor(v);
      svg.appendChild(el("line", { x1: m.l, y1: y, x2: w - m.r, y2: y, class: "grid-line" }));
      svg.appendChild(el("text", { x: m.l - 8, y: y + 4, class: "tick-text", "text-anchor": "end" }, document.createTextNode("₹" + v)));
    }
    cfg.labels.forEach((lb, i) => svg.appendChild(el("text", { x: xs[i], y: h - 14, class: "tick-text", "text-anchor": "middle" }, document.createTextNode(lb))));
    // area
    const line = cfg.data.map((v, i) => `${i ? "L" : "M"} ${xs[i]} ${yFor(v)}`).join(" ");
    svg.appendChild(el("path", { d: `${line} L ${xs[xs.length - 1]} ${yFor(0)} L ${xs[0]} ${yFor(0)} Z`, fill: "url(#vcap)" }));
    svg.appendChild(el("path", { d: line, fill: "none", stroke: cssVar("var(--c-fg)"), "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }));
    cfg.data.forEach((v, i) => {
      const last = i === cfg.data.length - 1;
      svg.appendChild(el("circle", { cx: xs[i], cy: yFor(v), r: last ? 6 : 3, fill: last ? cssVar("var(--ey-yellow)") : cssVar("var(--c-fg)"), stroke: last ? cssVar("var(--c-fg)") : "none", "stroke-width": last ? 1.5 : 0 }));
      const band = el("rect", { x: xs[i] - iw / cfg.labels.length / 2, y: m.t, width: iw / cfg.labels.length, height: ih, fill: "transparent", style: "cursor:crosshair" });
      band.addEventListener("mousemove", (e) => ttShow(`<div class="tt-title">${cfg.labels[i]}</div><div class="tt-row">Cumulative value<b>₹${v} Cr</b></div>`, e.clientX, e.clientY));
      band.addEventListener("mouseleave", ttHide);
      svg.appendChild(band);
    });
    const li = cfg.data.length - 1;
    svg.appendChild(el("text", { x: xs[li], y: yFor(cfg.data[li]) - 14, class: "value-text", "text-anchor": "end", "font-weight": "700", "font-size": "14" }, document.createTextNode("₹" + cfg.data[li] + " Cr")));
    container.appendChild(svg);
  };

  /* =====================================================================
     GANTT — phase timeline
     ===================================================================== */
  EYCharts.gantt = function (container, cfg) {
    container.innerHTML = "";
    const rowH = 52, w = 720, m = { l: 40, r: 20, t: 34, b: 10 };
    const h = m.t + m.b + cfg.phases.length * rowH;
    const iw = w - m.l - m.r;
    const svg = svgRoot(w, h);
    const wk = iw / cfg.totalWeeks;
    // week gridlines (every 4 weeks)
    for (let x = 0; x <= cfg.totalWeeks; x += 4) {
      const px = m.l + x * wk;
      svg.appendChild(el("line", { x1: px, y1: m.t - 6, x2: px, y2: h - m.b, class: "grid-line" }));
      svg.appendChild(el("text", { x: px, y: m.t - 12, class: "tick-text", "text-anchor": "middle", "font-size": "10.5" }, document.createTextNode("W" + x)));
    }
    cfg.phases.forEach((p, i) => {
      const y = m.t + i * rowH + rowH / 2;
      const x0 = m.l + p.start * wk, bw = p.span * wk;
      const g = el("g", { style: "cursor:pointer" });
      // label sits above the bar so milestone diamonds never overlap text
      g.appendChild(el("text", { x: x0, y: y - 18, class: "value-text", "font-size": "12.5", "font-weight": "600" }, document.createTextNode(p.no + " · " + p.name)));
      g.appendChild(el("rect", { x: x0, y: y - 11, width: bw, height: 22, rx: 5, fill: cssVar(p.color), "fill-opacity": .18, stroke: cssVar(p.color), "stroke-width": 2 }));
      // milestone diamond at end
      const mx = x0 + bw, s = 6;
      g.appendChild(el("path", { d: `M ${mx} ${y - s} L ${mx + s} ${y} L ${mx} ${y + s} L ${mx - s} ${y} Z`, fill: cssVar("var(--ey-yellow)"), stroke: cssVar("var(--c-fg)"), "stroke-width": 1 }));
      g.addEventListener("mousemove", (e) => ttShow(`<div class="tt-title">${p.no} · ${p.name}</div><div class="tt-row">${p.weeks}</div><div class="tt-row" style="color:rgba(255,255,255,.7)">◆ ${p.deliverable}</div>`, e.clientX, e.clientY));
      g.addEventListener("mouseleave", ttHide);
      svg.appendChild(g);
    });
    container.appendChild(svg);
  };

  /* =====================================================================
     COUNT-UP — animate number into view
     ===================================================================== */
  EYCharts.countUp = function (node, target, opts) {
    opts = opts || {};
    const dur = opts.dur || 1400, dec = opts.decimals || 0;
    const prefix = opts.prefix || "", suffix = opts.suffix || "";
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      const val = target * e;
      node.textContent = prefix + val.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else node.textContent = prefix + Number(target).toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
    }
    requestAnimationFrame(tick);
  };

  window.EYCharts = EYCharts;
})();
