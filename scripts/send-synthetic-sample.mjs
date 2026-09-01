// LOCAL-ONLY diagnostic driver (never deployed).
// Sends a synthetic Hidden Profit payload through the REAL production handler
// with overridable email/first/last name for lookup-matching diagnostics.
// The Votel webhook URL is read from a 0600 local file, never printed.
//
// Usage: node scripts/send-synthetic-sample.mjs [email] [first_name] [last_name]
import { readFileSync } from 'node:fs';

const URL_FILE =
  '/home/derrick/.hermes/cache/browser-use/workspace/20260901_160420_f0bf04/votel-hidden-profit-webhook-url.json';

const [emailArg, firstNameArg, lastNameArg] = process.argv.slice(2);

const webhookUrl = JSON.parse(readFileSync(URL_FILE, 'utf8')).webhook_url;
if (!webhookUrl || !webhookUrl.startsWith('https://app.votel.ai/')) {
  throw new Error('Invalid or missing webhook URL file');
}
process.env.VOTEL_HIDDEN_PROFIT_WEBHOOK_URL = webhookUrl;

const { handler } = await import('../netlify/functions/audit-submit.mjs');

const input = {
  submissionVersion: 'hidden-profit-v1',
  leadCapture: {
    firstName: firstNameArg || 'Zzsynthetic',
    lastName: lastNameArg || 'Testerson',
    companyName: 'SYNTHETIC TEST HVAC LLC (Delete Me)',
    email: emailArg || 'synthetic.hiddenprofit.20260901@example.com',
    phone: '(312) 555-0199',
    website: 'https://synthetic-test.example.com',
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
  attribution: { utm_source: 'synthetic-test', utm_medium: 'e2e-verification', utm_campaign: 'none' },
  consent: { resultsEmail: true, sms: false, call: false },
};

const res = await handler({ httpMethod: 'POST', body: JSON.stringify(input) }, { timeoutMs: 9000 });
const body = JSON.parse(res.body);
console.log(JSON.stringify({ status: res.statusCode, ok: body.ok === true, submissionId: body.submissionId || null, error: body.error || null }));