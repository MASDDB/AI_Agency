export const SITE = {
  name: "Lillian Management LLC",
  url: "https://lillianmgt.com",
  pricingUrl: "https://lillianmgt.com/pricing",
  assessmentUrl: "https://lillianmgt.com"
};

export const PLANS = [
  {
    slug: "momentum",
    name: "Momentum Engine",
    color: "#e74c3c",
    tagline: "Build the foundation. Capture demand. Follow up automatically.",
    setup: 997,
    monthly: 1497,
    annual: 13473, // 3 months free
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
    ctaHref: SITE.assessmentUrl
  },
  {
    slug: "ai-closer",
    name: "AI Closer",
    color: "#f39c12",
    tagline: "Fix follow-up gaps. Lift show & close rates without extra ad spend.",
    setup: 2497,
    monthly: 3497,
    annual: 31473,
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
    ctaHref: SITE.assessmentUrl
  },
  {
    slug: "infinity",
    name: "Infinity Stack",
    color: "#2ecc71",
    tagline: "Scale with omni-channel AI agents, advanced optimization & exec dashboards.",
    setup: 4997,
    monthly: 6997,
    annual: 62973,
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
    ctaHref: SITE.assessmentUrl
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
  { feature: "Executive Scorecard (CAC, LTV, cohorts)", momentum: "Basic (CAC, payback)", aiCloser: "CAC, LTV, payback", infinity: "CAC, LTV, payback, cohorts" },
  { feature: "Quarterly growth sprints", momentum: "—", aiCloser: "✓", infinity: "Enhanced" }
];