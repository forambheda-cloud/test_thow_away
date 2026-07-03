/* ============================================================================
   EY Strategy Proposal — Meeting-notes context engine (client-side only)
   ----------------------------------------------------------------------------
   Notes are QUALITATIVE inputs. This engine reads them entirely in the browser
   (nothing is sent anywhere), detects themes and pulls verbatim quotes, then
   connects each theme to the EXISTING diagnostic numbers to generate insights.
   It never changes any figure — the numbers are fixed facts; the notes only
   decide which of them the storyline emphasises.
   ========================================================================== */
(function () {
  // Each theme maps to a diagnostic dimension so its "evidence" is pulled
  // straight from the fixed numbers in EY_DATA.compass.dimensions.
  const THEMES = [
    { key: "cost",       dim: "cost",       label: "People cost",
      kw: [/manpower cost/i, /people cost/i, /labou?r cost/i, /cost base/i, /cost line/i, /margin/i, /overhead/i, /wage/i, /salary bill/i, /productiv/i, /expensive/i, /cost.{0,6}creep/i, /people.?cost line/i] },
    { key: "structure",  dim: "structure",  label: "Structure & spans",
      kw: [/layer/i, /hierarch/i, /approval/i, /sign[- ]?off/i, /six sign/i, /bureaucr/i, /span of control/i, /too many manager/i, /reporting line/i, /slow.{0,10}(everything|decision)/i, /red tape/i] },
    { key: "talent",     dim: "talent",     label: "Talent & attrition",
      kw: [/attrition/i, /\bquit/i, /leaving/i, /keep leaving/i, /resign/i, /retention/i, /vacanc/i, /roles?.{0,10}(open|stay)/i, /hard to hire/i, /\btalent\b/i, /skills? gap/i, /notice period/i, /good people/i] },
    { key: "operating",  dim: "operating",  label: "Operating model",
      kw: [/integrat/i, /acquisition/i, /\bacqui/i, /merger/i, /shared service/i, /duplicat/i, /back[- ]?office/i, /\bgbs\b/i, /standardi[sz]/i, /multiple erp/i, /separate finance/i, /duplicated finance/i, /synerg/i] },
    { key: "digital",    dim: "digital",    label: "Digital & I4.0",
      kw: [/digital/i, /automat/i, /industry 4/i, /i4\.?0/i, /\berp\b/i, /analytics/i, /manual.{0,10}(process|work|task)/i, /legacy system/i, /technolog/i, /system.{0,10}fragment/i] },
    { key: "leadership", dim: "governance", label: "Leadership & succession",
      kw: [/succession/i, /retire/i, /retirement/i, /bench.{0,10}(thin|strength)/i, /leadership gap/i, /governance/i, /decision right/i, /key person/i] }
  ];

  function sentences(text) {
    return String(text).split(/(?:\n+|(?<=[.!?])\s+)/).map(s => s.trim()).filter(Boolean);
  }
  // Returns the first matching sentence not already claimed by another theme,
  // so no two insight cards quote the same line.
  function firstMatchSentence(text, kws, used) {
    for (const s of sentences(text)) {
      if (!kws.some(re => re.test(s))) continue;
      if (used && used.has(s)) continue;
      if (used) used.add(s);
      return s;
    }
    return null;
  }
  function trimQuote(q) { return String(q).replace(/^[\s\-–—•>*]+/, "").replace(/\s+/g, " ").trim(); }

  function extractQuotes(text) {
    let quotes = [];
    const m = text.match(/["“”]([^"“”]{16,200})["“”]/g);
    if (m) quotes = m.map(s => trimQuote(s.replace(/["“”]/g, "")));
    if (quotes.length < 2) {
      const signal = /\b(we|our|i|need|must|can'?t|cannot|too many|slow|losing|leaving|worry|worried|nervous|frustrat|biggest|keep|struggl|risk|concern|every)\b/i;
      sentences(text).forEach(s => {
        const c = trimQuote(s);
        if (c.length >= 26 && c.length <= 190 && signal.test(c) && !quotes.some(q => q === c)) quotes.push(c);
      });
    }
    return quotes;
  }

  function derive(notes) {
    const text = String(notes || "").replace(/ /g, " ");
    const out = { themes: [], insights: [], voices: [], detected: [], quotesCount: 0 };
    if (!text.trim() || !window.EY_DATA) return out;

    const dims = window.EY_DATA.compass.dimensions;
    const quotes = extractQuotes(text);
    out.quotesCount = quotes.length;
    const usedHeard = new Set(); // ensures each card quotes a distinct sentence

    THEMES.forEach(t => {
      if (!t.kw.some(re => re.test(text))) return;
      const dim = dims.find(d => d.key === t.dim);
      if (!dim) return;
      const m0 = dim.metrics[0];
      const heard = firstMatchSentence(text, t.kw, usedHeard);
      out.insights.push({
        key: t.key,
        label: t.label,
        color: dim.color,
        heard: heard ? trimQuote(heard) : null,
        metricName: m0.name,
        metricCur: m0.cur,
        metricBench: m0.bench,
        dimLabel: dim.label,
        summary: dim.summary,
        stake: dim.value
      });
    });

    // biggest value-at-stake first — leads the storyline with the largest prize
    out.insights.sort((a, b) => b.stake - a.stake);
    out.themes = out.insights.map(i => i.key);
    out.voices = quotes.slice(0, 2).map(q => ({ quote: q, who: "From your meeting notes", ctx: "Client conversation" }));
    out.detected = out.insights.map(i => ({ k: i.label, v: "₹" + i.stake + " Cr" }));
    return out;
  }

  window.EYContext = { derive: derive, THEMES: THEMES };
})();
