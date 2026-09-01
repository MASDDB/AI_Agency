// LOCAL-ONLY production E2E driver (never deployed).
// Submits one clearly-synthetic assessment to the LIVE production
// Netlify function at lillianmgmt.com exactly as the browser would.
//
// Usage: node scripts/prod-e2e-submit.mjs
const PROD_ENDPOINT = 'https://lillianmgmt.com/.netlify/functions/audit-submit';

const input = {
  submissionVersion: 'hidden-profit-v1',
  leadCapture: {
    firstName: 'Zzsynthetic',
    lastName: 'Prodtest',
    companyName: 'SYNTHETIC PROD E2E HVAC LLC (Delete Me)',
    email: 'synthetic.prod.hiddenprofit.20260901@example.com',
    phone: '(312) 555-0177',
    website: 'https://synthetic-prod-test.example.com',
  },
  answers: {
    industry: 'HVAC',
    revenueRange: '$1M - $5M',
    phoneAnswering: 'Owner',
    missedCalls: '25-40%',
    leadTracking: 'Spreadsheet',
  },
  scores: { aiReadiness: 62, exitReadiness: 48 },
  hiddenProfitEstimate: { annualLow: 50000, annualHigh: 120000 },
  primaryLeak: { id: 'missed_calls', title: 'Missed calls' },
  recommendedMission: { id: 'ai_reception', label: 'AI Reception' },
  attribution: { utm_source: 'synthetic-prod-e2e', utm_medium: 'e2e-verification', utm_campaign: 'none' },
  consent: { resultsEmail: true, sms: false, call: false },
};

const r = await fetch(PROD_ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(input),
});
const body = await r.json().catch(() => ({ unparsed: true }));
console.log(JSON.stringify({ status: r.status, ok: body.ok === true, submissionId: body.submissionId || null, error: body.error || null }));