/* ============================================================================
   EY Strategy Proposal — Data Layer
   ----------------------------------------------------------------------------
   ALL content is defined here so it can be edited without touching app logic.
   Figures are ILLUSTRATIVE / SYNTHETIC for demonstration. Swap in real client
   data (meeting notes, annual report, LinkedIn, verified media) as needed.
   ========================================================================== */

window.EY_DATA = {

  /* ---- Meta ------------------------------------------------------------- */
  meta: {
    engagement: "Organisation Diagnostic & Transformation",
    subtitle: "A proposal to reset structure, cost and productivity for the next phase of growth",
    client: "Meridian Industrials Ltd.",
    clientShort: "Meridian",
    preparedBy: "EY Business Consulting — People & Organisation / Operations",
    date: "03 July 2026",
    confidentiality: "Strictly Private & Confidential",
    disclaimer: "Illustrative demonstration — figures are synthetic and for pitch purposes only."
  },

  /* ---- Section 1 : Our Understanding of You ----------------------------- */
  understanding: {
    profile: {
      name: "Meridian Industrials Ltd.",
      founded: 1994,
      hq: "Pune, India",
      listing: "Listed — NSE / BSE",
      description:
        "A diversified mid-large industrial manufacturer supplying powertrain and braking systems, industrial pumps and motors, and precision-engineered components to automotive, energy and infrastructure customers across India, Europe and North America.",
      sector: "Diversified Industrials & Auto Components"
    },

    // Headline figures (count-up tiles). `accent:true` => EY-yellow emphasis.
    heroStats: [
      { label: "Revenue (FY25)", value: 4820, prefix: "₹", suffix: " Cr", sub: "≈ US$ 580m · 5-yr CAGR 9%", trend: "up" },
      { label: "EBITDA margin", value: 11.8, suffix: "%", decimals: 1, sub: "Down from 14.2% in FY22", trend: "down" },
      { label: "Total headcount", value: 14200, sub: "Across 11 plants · 5 states + Germany", trend: "flat" },
      { label: "Manpower cost", value: 14.0, suffix: "% of revenue", decimals: 1, sub: "Peer median 11.5% · +250 bps gap", trend: "down", accent: true }
    ],

    // Revenue by business unit (donut / bars) — categorical
    revenueMix: [
      { label: "Auto Components", value: 42, note: "Powertrain & braking systems" },
      { label: "Industrial Pumps & Motors", value: 31, note: "Water, energy, process industries" },
      { label: "Precision Engineered Products", value: 18, note: "High-tolerance machined parts" },
      { label: "Aftermarket & Services", value: 9, note: "Spares, refurb, contracts" }
    ],

    geography: [
      { label: "India", value: 68 },
      { label: "Europe", value: 18 },
      { label: "North America", value: 9 },
      { label: "Rest of World", value: 5 }
    ],

    // Manpower cost as % of revenue over time vs peer benchmark (line)
    manpowerTrend: {
      years: ["FY21", "FY22", "FY23", "FY24", "FY25"],
      company: [12.1, 12.4, 12.9, 13.5, 14.0],
      benchmark: [11.6, 11.5, 11.5, 11.4, 11.5]
    },

    // Headcount composition (stacked / bars)
    headcount: [
      { label: "Shop-floor / blue collar", value: 9600 },
      { label: "Staff / white collar", value: 3400 },
      { label: "Contract & temp", value: 1200 }
    ],

    // Industry-level challenges (context) with source tags
    industryChallenges: [
      { icon: "margin", title: "Margin compression", text: "Input-cost inflation and low-cost import competition are squeezing gross margins across Indian industrials.", source: "media" },
      { icon: "talent", title: "Skilled-talent scarcity", text: "Engineering and skilled-trade shortages, an ageing workforce and rising wage inflation outpacing productivity.", source: "media" },
      { icon: "automation", title: "Industry 4.0 disruption", text: "Automation, IoT and analytics are resetting the productivity frontier; laggards face a widening cost gap.", source: "report" },
      { icon: "supply", title: "Supply-chain reconfiguration", text: "China+1 and nearshoring are reshaping sourcing, footprint and working-capital needs.", source: "media" },
      { icon: "esg", title: "ESG & decarbonisation", text: "Scope 1–3 commitments and compliance cost are becoming a licence-to-operate and a customer requirement.", source: "report" },
      { icon: "demand", title: "Demand volatility", text: "End-market cyclicality and inventory corrections are pressuring capacity utilisation and cash.", source: "media" }
    ],

    // Company-specific challenges (what we heard / read) with source tags.
    // `theme` links each to the qualitative signals detected in meeting notes.
    clientChallenges: [
      { theme: "cost", title: "Manpower cost outrunning growth", text: "Manpower cost has risen from 12.1% to 14.0% of revenue in four years — ~250 bps above peer median, roughly ₹120 Cr of annual drag.", source: "notes", tag: "CFO roundtable · 12 Jun 26" },
      { theme: "structure", title: "Too many layers, narrow spans", text: "Nine layers from CEO to shop floor and an average span of control of 4.8 are slowing decisions and inflating supervisory cost.", source: "notes", tag: "COO review · 18 Jun 26" },
      { theme: "operating", title: "Unfinished post-merger integration", text: "The 2023 German acquisition still runs duplicated corporate and finance functions; target synergies are ~60% captured.", source: "report", tag: "Annual Report FY25" },
      { theme: "talent", title: "Engineering talent attrition", text: "White-collar engineering attrition of ~24% is delaying NPD programmes and stretching delivery timelines.", source: "linkedin", tag: "LinkedIn talent signals" },
      { theme: "digital", title: "Fragmented shared services", text: "Three separate finance teams and three ERP instances across business units create rework and limited transparency.", source: "notes", tag: "CFO roundtable · 12 Jun 26" },
      { theme: "leadership", title: "Leadership succession risk", text: "Around 40% of plant leadership is retirement-eligible within four years, with succession coverage below 35%.", source: "notes", tag: "CHRO discussion · 24 Jun 26" }
    ],

    // Verbatim-style callouts from meeting notes
    voices: [
      { quote: "We are hiring faster than we are getting more productive. Something in the operating model has to change.", who: "Chief Financial Officer", ctx: "CFO roundtable, 12 June 2026" },
      { quote: "Every decision seems to need six sign-offs. Our best engineers are frustrated and leaving.", who: "Chief Operating Officer", ctx: "COO review, 18 June 2026" }
    ],

    sources: [
      { type: "notes", label: "Client meeting notes", detail: "CFO, COO & CHRO discussions, Jun 2026" },
      { type: "report", label: "Annual Report & investor deck", detail: "Meridian Industrials FY25" },
      { type: "linkedin", label: "LinkedIn talent signals", detail: "Headcount, hiring & attrition trends" },
      { type: "media", label: "Verified media & industry data", detail: "Sector press and analyst notes" }
    ],

    // Example qualitative notes to demo the "tune from your notes" engine.
    // Notes are QUALITATIVE only — they surface insights against the fixed
    // numbers; they never overwrite the quantitative data.
    exampleNotes:
`Kick-off conversations with the CFO, COO and CHRO — 1–2 July 2026.

CFO: "We are hiring faster than we are getting more productive." Very focused on the people-cost line and protecting margin; wants a hard number on where the manpower cost can come down. Feels the cost base is creeping up every year.

COO: "Every decision needs six sign-offs." Frustrated by how many layers and approvals sit between him and the shop floor — says the hierarchy is too deep and it is slowing everything down. Also flagged that the 2023 acquisition is still not integrated — duplicated finance teams and multiple ERP systems.

CHRO: Attrition is the biggest worry, especially in engineering and design — good people keep leaving and roles stay open for months. Also nervous about succession: a large chunk of plant leadership can retire in the next few years and the bench is thin.

Board wants to protect margin and still scale into new export markets without the cost base ballooning.`
  },

  /* ---- Section 2 : Why EY ---------------------------------------------- */
  whyEy: {
    lead: "A proven partner for industrial organisation and cost transformation — combining sector depth, a proprietary diagnostic, and delivery certainty.",
    stats: [
      { label: "Org & cost transformation engagements delivered globally", value: 1200, suffix: "+" },
      { label: "Companies in our organisation benchmarking database", value: 3500, suffix: "+" },
      { label: "People & Organisation practitioners in India", value: 220, suffix: "" },
      { label: "Dedicated industrials & auto-component specialists", value: 45, suffix: "" }
    ],
    differentiators: [
      { title: "Proprietary Org Diagnostic Compass", text: "A live, data-driven diagnostic (Section 3) that benchmarks structure, cost and productivity and quantifies value at stake in weeks, not months." },
      { title: "Sector depth in industrials", text: "Deep experience across auto components, pumps and precision engineering — we speak your operating language from day one." },
      { title: "Benchmarking that is defensible", text: "3,500+ company database lets us anchor every recommendation to credible peer evidence, not opinion." },
      { title: "Delivery certainty", text: "A dedicated PMO, capability transfer and value-tracking discipline so savings are banked, not just designed." }
    ],
    // Anonymised case studies with quantified impact
    cases: [
      {
        sector: "Global auto-component major",
        challenge: "Nine management layers and a bloated corporate centre following three acquisitions.",
        approach: "Full organisation redesign — delayering, span-of-control reset and corporate-centre reshaping.",
        impacts: [
          { value: "22%", label: "reduction in management layers" },
          { value: "₹340 Cr", label: "annual cost take-out" },
          { value: "40%", label: "faster decision cycle" }
        ]
      },
      {
        sector: "Diversified ₹9,000 Cr manufacturer",
        challenge: "Five separate finance and HR back-offices with no common process or system.",
        approach: "Designed and stood up a Global Business Services (GBS) centre with a single operating model.",
        impacts: [
          { value: "31%", label: "support-function cost reduction" },
          { value: "5→1", label: "back-offices consolidated" },
          { value: "18 mo", label: "to run-rate savings" }
        ]
      },
      {
        sector: "Industrial pumps & motors group",
        challenge: "Stagnant revenue per employee and rising contract-labour premium.",
        approach: "Manpower productivity programme — workload modelling, shift redesign and Industry 4.0 pilots.",
        impacts: [
          { value: "+18%", label: "revenue per employee" },
          { value: "260 bps", label: "manpower cost as % of revenue" },
          { value: "14 mo", label: "payback" }
        ]
      },
      {
        sector: "Precision-engineering exporter",
        challenge: "24% engineering attrition eroding delivery and NPD velocity.",
        approach: "Talent operating-model redesign, career architecture and targeted retention economics.",
        impacts: [
          { value: "−9 pts", label: "attrition in 12 months" },
          { value: "34%", label: "faster role fill" },
          { value: "2.1x", label: "internal fill rate" }
        ]
      }
    ],
    recognition: [
      "Recognised leader in operations & organisation consulting by leading analyst firms",
      "Sector coverage across auto, industrials, energy, consumer and infrastructure",
      "Global methodology assets and benchmarking updated continuously"
    ],
    team: [
      { name: "Ananya Rao", role: "Partner — People & Organisation", exp: "22 yrs · Led 40+ org redesigns across industrials" },
      { name: "Vikram Menon", role: "Partner — Operations Transformation", exp: "24 yrs · Manpower productivity & GBS specialist" },
      { name: "Sara Fischer", role: "Director — Benchmarking & Analytics", exp: "16 yrs · Owns the Compass benchmarking engine" },
      { name: "Rahul Iyer", role: "Senior Manager — Delivery & PMO", exp: "13 yrs · Value assurance across 30+ programmes" }
    ]
  },

  /* ---- Section 3 : Org Diagnostic Compass ------------------------------ */
  // scores are 0-100 maturity. `current` from diagnostic, `benchmark` = peer
  // median, `target` = EY recommended. `value` = ₹ Cr value at stake at target.
  compass: {
    bands: [
      { min: 0,  max: 40,  label: "Lagging",   color: "var(--ey-red)" },
      { min: 40, max: 61,  label: "Developing", color: "var(--ey-orange)" },
      { min: 61, max: 81,  label: "Advancing", color: "var(--ey-blue)" },
      { min: 81, max: 101, label: "Leading",   color: "var(--ey-green)" }
    ],
    dimensions: [
      {
        key: "structure", short: "Structure & Design", label: "Organisation Structure & Design",
        current: 42, benchmark: 61, target: 78, value: 64, color: "var(--cat-1)",
        summary: "Deep hierarchy and narrow spans are inflating supervisory cost and slowing decisions.",
        metrics: [
          { name: "Layers, CEO → shop floor", cur: "9", bench: "6–7", tgt: "6" },
          { name: "Average span of control", cur: "4.8", bench: "6.5", tgt: "7.0" },
          { name: "Supervisory roles (% of staff)", cur: "19%", bench: "12%", tgt: "12%" }
        ]
      },
      {
        key: "cost", short: "Cost & Productivity", label: "Cost & Productivity",
        current: 38, benchmark: 60, target: 80, value: 120, color: "var(--cat-2)",
        summary: "Manpower cost is 250 bps above peers and revenue per employee trails the sector.",
        metrics: [
          { name: "Manpower cost (% of revenue)", cur: "14.0%", bench: "11.5%", tgt: "11.5%" },
          { name: "Revenue per employee", cur: "₹33.9 L", bench: "₹41.0 L", tgt: "₹40.0 L" },
          { name: "Contract-labour premium", cur: "High", bench: "Moderate", tgt: "Low" }
        ]
      },
      {
        key: "talent", short: "Talent & Capability", label: "Talent & Capability",
        current: 46, benchmark: 58, target: 75, value: 38, color: "var(--cat-3)",
        summary: "Engineering attrition and thin succession coverage are a delivery and continuity risk.",
        metrics: [
          { name: "White-collar attrition", cur: "24%", bench: "15%", tgt: "14%" },
          { name: "Engineering role fill time", cur: "96 days", bench: "55 days", tgt: "50 days" },
          { name: "Critical-role succession cover", cur: "34%", bench: "65%", tgt: "70%" }
        ]
      },
      {
        key: "operating", short: "Operating Model", label: "Operating Model & Shared Services",
        current: 35, benchmark: 62, target: 82, value: 47, color: "var(--cat-4)",
        summary: "Fragmented back-offices and incomplete integration create rework and cost duplication.",
        metrics: [
          { name: "Processes in shared services", cur: "22%", bench: "55%", tgt: "60%" },
          { name: "Separate finance back-offices", cur: "3", bench: "1", tgt: "1" },
          { name: "Post-merger synergy capture", cur: "60%", bench: "90%", tgt: "95%" }
        ]
      },
      {
        key: "digital", short: "Digital & I4.0", label: "Digital & Industry 4.0 Maturity",
        current: 31, benchmark: 54, target: 72, value: 52, color: "var(--cat-5)",
        summary: "Low shop-floor automation and a fragmented digital core are capping productivity gains.",
        metrics: [
          { name: "Shop-floor automation index", cur: "2.1 / 5", bench: "3.4 / 5", tgt: "4.0 / 5" },
          { name: "Core ERP instances", cur: "3", bench: "1", tgt: "1" },
          { name: "Analytics adoption", cur: "Low", bench: "Moderate", tgt: "High" }
        ]
      },
      {
        key: "governance", short: "Leadership & Governance", label: "Leadership & Governance",
        current: 51, benchmark: 63, target: 78, value: 19, color: "var(--cat-1)",
        summary: "Unclear decision rights and heavy forums are diluting accountability and speed.",
        metrics: [
          { name: "Decision cycle time (index)", cur: "Slow", bench: "Moderate", tgt: "Fast" },
          { name: "Decision-rights clarity (RACI)", cur: "42%", bench: "70%", tgt: "80%" },
          { name: "Governance forum efficiency", cur: "Low", bench: "Moderate", tgt: "High" }
        ]
      }
    ],
    // Priority matrix (impact vs ease). x=ease 0-100, y=impact 0-100, r scales value.
    priority: [
      { key: "structure",  x: 72, y: 68, note: "Quick win" },
      { key: "cost",       x: 54, y: 92, note: "Flagship" },
      { key: "talent",     x: 58, y: 46, note: "Enabler" },
      { key: "operating",  x: 40, y: 62, note: "Structural" },
      { key: "digital",    x: 26, y: 70, note: "Big bet" },
      { key: "governance", x: 80, y: 34, note: "Fill-in" }
    ]
  },

  /* ---- Section 4 : Approach & Methodology ------------------------------ */
  approach: {
    lead: "A four-phase approach that moves from evidence to design to banked value — with the Compass as a living instrument throughout.",
    principles: [
      { title: "Evidence-led", text: "Every recommendation anchored to diagnostic data and peer benchmarks." },
      { title: "Co-created", text: "Designed with your leaders so the target operating model sticks." },
      { title: "Value-assured", text: "A live value tracker from week one — we manage to banked savings." },
      { title: "Capability-building", text: "We transfer the Compass and methods so the gains outlast us." }
    ],
    phases: [
      {
        no: "01", name: "Mobilise", weeks: "Weeks 1–2", start: 0, span: 2, color: "var(--cat-4)",
        activities: ["Confirm scope, hypotheses & value ambition", "Stand up PMO, governance & data room", "Deploy the Org Diagnostic Compass"],
        deliverable: "Mobilisation pack & baseline"
      },
      {
        no: "02", name: "Diagnose", weeks: "Weeks 3–8", start: 2, span: 6, color: "var(--cat-1)",
        activities: ["Structure, spans & layers analysis", "Manpower cost & productivity benchmarking", "Talent, operating-model & digital assessment", "Quantify value at stake"],
        deliverable: "Diagnostic & value-at-stake case"
      },
      {
        no: "03", name: "Design", weeks: "Weeks 9–16", start: 8, span: 8, color: "var(--cat-2)",
        activities: ["Target operating model & structure", "Span & layer redesign", "Shared-services / GBS blueprint", "Talent & governance model"],
        deliverable: "Target operating model & blueprint"
      },
      {
        no: "04", name: "Plan & Mobilise value", weeks: "Weeks 17–20", start: 16, span: 4, color: "var(--cat-5)",
        activities: ["Implementation roadmap & sequencing", "Business case & value-capture plan", "Change, comms & capability plan", "Value-tracking handover"],
        deliverable: "Roadmap, business case & value tracker"
      }
    ],
    totalWeeks: 20,
    // Cumulative value capture curve (₹ Cr) over rollout quarters
    valueCurve: {
      quarters: ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8"],
      cumulative: [12, 46, 98, 158, 214, 268, 312, 340]
    },
    governance: [
      { level: "Steering Committee", who: "Client CXO + EY Partners", cadence: "Monthly", role: "Direction, trade-offs, value sign-off" },
      { level: "Programme (PMO)", who: "Client PMO lead + EY Delivery lead", cadence: "Weekly", role: "Delivery, risks, value tracking" },
      { level: "Workstream teams", who: "Joint client–EY teams", cadence: "Twice weekly", role: "Analysis, design, implementation" }
    ],
    deliverables: [
      "Live Org Diagnostic Compass with your data",
      "Value-at-stake case, quantified and phased",
      "Target operating model & organisation design",
      "Span-and-layer and shared-services blueprint",
      "Implementation roadmap & business case",
      "Value tracker and capability handover"
    ]
  }
};
