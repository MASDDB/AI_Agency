export const SITE = {
  name: "Lillian Management LLC",
  url: "https://lillianmgt.com",
  pricingUrl: "https://lillianmgt.com/pricing",
  auditUrl: "https://app.trylegacyos.com"
};

/* ── Offer Architecture (CEO-approved) ───────────────────────
   Score 0-39  → Fix Sprint ($3,500)  → Anchor: AI Receptionist
   Score 40-54 → Fix Sprint + Exit Readiness ($5,500)
   Score 55-69 → Hardening Sprint ($5,500) + AI Receptionist
   Score 70-84 → Scale Retainer ($2,500/mo) + AI Receptionist
   Score 85-100→ Exit Retainer ($4,500/mo) + AI Receptionist
───────────────────────────────────────────────────────────────*/

export const OFFERS = [
  {
    slug: "receptionist",
    name: "24/7 AI Receptionist",
    color: "#e74c3c",
    tagline: "Never miss another lead. Your AI voice agent answers every call.",
    setup: 750,
    monthly: 1250,
    annual: 15000, // 12 months
    guarantee: "If the agent misses 3+ calls in 30 days, next month is free.",
    bestFor: "All businesses. This is the anchor product.",
    features: [
      "Answers every missed call 24/7/365",
      "Qualifies leads and books appointments",
      "Routes emergencies to on-call staff",
      "Sends SMS confirmation within 60 seconds",
      "Monthly report: calls answered, revenue recovered",
      "Dedicated local phone number",
      "Calendar integration (Google / Outlook)"
    ],
    ctaLabel: "Check Availability",
    ctaHref: "/book-demo",
    anchor: true
  },
  {
    slug: "fix-sprint",
    name: "Revenue Leak Fix Sprint",
    color: "#f39c12",
    tagline: "Fix your top 3 revenue leaks in 30 days.",
    price: 3500,
    guarantee: "If you don't see measurable improvement in 30 days, we keep working at no charge.",
    bestFor: "Score 0-39 (D/F leaks). Businesses bleeding leads.",
    features: [
      "Fix #1 deployed: AI Receptionist ($750 setup + $0 first month included)",
      "Fix #2 deployed: CTA / landing page cleanup",
      "Fix #3 deployed: Quote follow-up sequence (24h/72h/7d)",
      "SOP documentation for all 3 fixes",
      "30-day metrics dashboard: before/after",
      "Results review call with action plan"
    ],
    ctaLabel: "Book Your Sprint",
    ctaHref: "/book-demo",
    mostPopular: true
  },
  {
    slug: "exit-readiness",
    name: "Hidden Profit + Exit Readiness Check",
    color: "#3498db",
    tagline: "Build your buyer-ready data room and find hidden profit fast.",
    price: 2000,
    guarantee: "Exit Readiness Scorecard delivered in 21 days or full refund.",
    bestFor: "Score 40-54 (C). Functional core, but gaps in systems.",
    features: [
      "Database Reactivation Playbook (campaign design + scripts)",
      "Buyer-Ready Data Room (digital folder structure)",
      "Exit Readiness Scorecard (6 dimensions, 0-100)",
      "Financial normalization summary",
      "Owner-dependence assessment",
      "Systems maturity scan report"
    ],
    ctaLabel: "Get Your Scorecard",
    ctaHref: "/book-demo"
  },
  {
    slug: "hardening",
    name: "Hardening Sprint",
    color: "#9b59b6",
    tagline: "Systematize what works. Build the machine.",
    price: 5500,
    guarantee: "KPI dashboard live within 60 days or we work free until it is.",
    bestFor: "Score 55-69 (B). Solid foundation, ready to scale.",
    features: [
      "Everything in Fix Sprint (AI Receptionist included)",
      "Live KPI dashboard (5 core metrics, updated hourly)",
      "5 core SOPs documented in Canopy",
      "Review auto-solicitation system deployed",
      "Database reactivation calendar (quarterly cadence)",
      "Monthly profit pulse report"
    ],
    ctaLabel: "Harden My Business",
    ctaHref: "/book-demo"
  },
  {
    slug: "retainer",
    name: "AI Partnership Retainer",
    color: "#27ae60",
    tagline: "AI agents running your ops. You focus on growth.",
    monthly: 2500,
    annual: 30000,
    monthlyExit: 4500,
    guarantee: "90-day ROI plan. Miss a milestone, extend free.",
    bestFor: "Score 70+ (A/A+). Systems proven, ready for AI scale.",
    features: [
      "AI Receptionist (always included)",
      "Weekly profit pulse call (15 min, templated)",
      "Monthly improvement deployment",
      "Quarterly strategic review deck",
      "Buyer-ready data room maintained",
      "Territory expansion research",
      "Priority agent access for ad-hoc requests"
    ],
    ctaLabel: "Become a Partner",
    ctaHref: "/book-demo"
  }
];

/* ── Score → Offer Mapping (auto-used by audit system) ───────*/
export const SCORE_MAP = [
  { min: 85, max: 100, grade: "A+", offer: "retainer", label: "Exit Retainer", monthly: 4500 },
  { min: 70, max: 84,  grade: "A",  offer: "retainer", label: "Scale Retainer",  monthly: 2500 },
  { min: 55, max: 69,  grade: "B",  offer: "hardening", label: "Hardening Sprint", price: 5500 },
  { min: 40, max: 54,  grade: "C",  offer: "fix-sprint", label: "Fix Sprint + Exit Ready", price: 5500 },
  { min: 0,  max: 39,  grade: "D/F", offer: "fix-sprint", label: "Fix Sprint", price: 3500 }
];

export const getOfferForScore = (score: number) => {
  const match = SCORE_MAP.find(m => score >= m.min && score <= m.max);
  if (!match) return SCORE_MAP[SCORE_MAP.length - 1];
  const offer = OFFERS.find(o => o.slug === match.offer);
  return { ...match, offer };
};

/* ── Legacy plans (keep for existing customers) ──────────────*/
export const PLANS = [
  {
    slug: "momentum",
    name: "Momentum Engine",
    color: "#e74c3c",
    tagline: "Build the foundation. Capture demand. Follow up automatically.",
    setup: 297,
    monthly: 297,
    annual: 2673,
    guarantee: "60-day KPI Guarantee — or we work at no charge until it's hit (fair-use).",
    bestFor: "Foundational (0–50 score). New or under-systematized ops.",
    features: [
      "Inbound funnel (form + calendar + confirmations)",
      "Missed-call text-back & speed-to-lead",
      "Email/SMS nurture incl. review & referral prompts",
      "Pipeline & auto-tagging with basic dashboard",
      "Quarterly Offer Refresh",
      "Predictive Optimizer (starter)",
      "Executive Scorecard (basic: CAC, payback)"
    ],
    ctaLabel: "Take the 2-Minute Assessment",
    ctaHref: SITE.auditUrl
  },
  {
    slug: "ai-closer",
    name: "AI Closer",
    color: "#f39c12",
    tagline: "Fix follow-up gaps. Lift show & close rates without extra ad spend.",
    setup: 497,
    monthly: 497,
    annual: 4473,
    guarantee: "20% more appointments OR 10+ hours saved weekly within 60 days, or we keep working at no charge (fair-use).",
    bestFor: "Intermediate (51–75 score). Leads in, conversions leaking.",
    features: [
      "Everything in Momentum",
      "AI objection handling & no-show revival cadences",
      "Stage-based automations & SLA alerts",
      "Live KPI board (contact→booking→show→close)",
      "Offer testing monthly",
      "Predictive Optimizer (budget & offer tests)",
      "Executive Scorecard (CAC, LTV, payback)"
    ],
    mostPopular: true,
    ctaLabel: "Take the 2-Minute Assessment",
    ctaHref: SITE.auditUrl
  },
  {
    slug: "infinity",
    name: "Infinity Stack",
    color: "#2ecc71",
    tagline: "Scale with omni-channel AI agents, advanced optimization & exec dashboards.",
    setup: 997,
    monthly: 997,
    annual: 8973,
    guarantee: "90-day ROI plan with milestone KPIs; miss a milestone and we extend service at no charge (fair-use).",
    bestFor: "Advanced (76–100 score). Ready to scale systems and channels.",
    features: [
      "Everything in AI Closer",
      "Omni-channel AI agents (voice/chat/inbox) with human handoff",
      "Predictive Optimizer (full: budget shifts & anomaly alerts)",
      "Executive Scorecard (CAC, LTV, cohorts & revenue roll-ups)",
      "Quarterly Growth Sprints (new channels/offers/partnerships)"
    ],
    ctaLabel: "Take the 2-Minute Assessment",
    ctaHref: SITE.auditUrl
  }
];

export const COMPARISON = [
  { feature: "Inbound funnel (form/calendar/confirm)", momentum: "✓", aiCloser: "✓", infinity: "✓" },
  { feature: "Missed-call text-back & speed-to-lead", momentum: "✓", aiCloser: "✓", infinity: "✓" },
  { feature: "Email/SMS nurture, reviews & referrals", momentum: "✓", aiCloser: "✓", infinity: "✓" },
  { feature: "Pipeline & auto-tagging", momentum: "✓", aiCloser: "✓", infinity: "Advanced" },
  { feature: "AI objection handling & no-show revival", momentum: "—", aiCloser: "✓", infinity: "✓" },
  { feature: "Stage automations & SLA alerts", momentum: "—", aiCloser: "✓", infinity: "✓" },
  { feature: "Live KPI dashboard (contact→close)", momentum: "Basic", aiCloser: "Pro", infinity: "Executive" },
  { feature: "Predictive Optimizer (budget & offer tests)", momentum: "Starter", aiCloser: "Full", infinity: "Full + alerts" },
  { feature: "Executive Scorecard (CAC, LTV, cohorts)", momentum: "Basic (CAC, payback)", aiCloser: "CAC, LTV, payback", infinity: "CAC, LTV, payback, cohorts" }
];
