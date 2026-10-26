// Contact-page inquiry intake.
//
// Deliberately separate from audit-submit.mjs (Hidden Profit Check-Up):
//   - its own webhook env vars (VOTEL_CONTACT_WEBHOOK_URL / VOTEL_CONTACT_WEBHOOK_TOKEN)
//   - its own payload marker (kind: 'contact_inquiry', pipeline: 'contact_inquiries')
// so generic contact traffic can never be scored, qualified, or blended into
// diagnostic submissions.
//
// If the contact webhook is not configured, production returns 503 and the
// front-end falls back to a prefilled mailto: link so the enquiry is not lost.
// Nothing is ever silently discarded.

const SUBMISSION_VERSION = 'contact-v1';
const KIND = 'contact_inquiry';
const PIPELINE = 'contact_inquiries';
const SOURCE = 'lillianmgmt.com/contact';
const DEFAULT_TIMEOUT_MS = 8_000;
const MESSAGE_MAX = 4_000;

const INDUSTRIES = new Set([
  'hvac',
  'plumbing',
  'electrical',
  'contractor',
  'healthcare',
  'realestate',
  'agency',
  'other',
]);

const REVENUE_BANDS = new Set(['0-10k', '10k-25k', '25k-50k', '50k-100k', '100k+']);

const SMS_CONSENT_TEXT =
  'By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help.';

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

function clean(value, max = 500) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function cleanMultiline(value, max = MESSAGE_MAX) {
  return typeof value === 'string'
    ? value.replace(/\r\n/g, '\n').trim().slice(0, max)
    : '';
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function digitsOf(value) {
  return String(value || '').replace(/\D/g, '');
}

function normalizePhone(value) {
  const digits = digitsOf(value);
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length >= 7 && digits.length <= 15) return `+${digits}`;
  return null;
}

function attributionOf(input) {
  const source = input && typeof input.attribution === 'object' && input.attribution !== null
    ? input.attribution
    : {};
  const out = {};
  for (const key of [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
    'fbclid',
    'referrer',
    'page',
  ]) {
    const value = clean(source[key], 300);
    if (value) out[key] = value;
  }
  return out;
}

function splitName(name) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return { first: parts[0] || '', last: '' };
  return { first: parts[0], last: parts.slice(1).join(' ') };
}

export function buildPayload(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Invalid submission' };
  }

  const name = clean(input.name, 120);
  const email = clean(input.email, 254).toLowerCase();
  const phoneRaw = clean(input.phone, 40);
  const message = cleanMultiline(input.message);
  const industry = clean(input.industry, 40).toLowerCase();
  const monthlyRevenue = clean(input.monthlyRevenue, 20).toLowerCase();

  if (name.length < 2) return { error: 'Please enter your name.' };
  if (!validEmail(email)) return { error: 'Please enter a valid email address.' };

  const phone = normalizePhone(phoneRaw);
  if (!phone) return { error: 'Please enter a valid phone number.' };

  if (!INDUSTRIES.has(industry)) return { error: 'Please select your industry.' };
  if (message.length < 5) return { error: 'Please tell us what you need help with.' };
  if (monthlyRevenue && !REVENUE_BANDS.has(monthlyRevenue)) {
    return { error: 'Please choose a revenue range from the list.' };
  }

  const smsConsent = input.smsConsent === true;
  const now = new Date().toISOString();
  const submissionId = `contact_${now.replace(/[^0-9]/g, '').slice(0, 14)}_${Math.random()
    .toString(36)
    .slice(2, 10)}`;
  const nameParts = splitName(name);
  const attribution = attributionOf(input);

  return {
    payload: {
      kind: KIND,
      pipeline: PIPELINE,
      submission_version: SUBMISSION_VERSION,
      submission_id: submissionId,
      submitted_at: now,
      source: SOURCE,
      // Flat mirrors of the key values. Votel's webhook trigger resolves
      // {{trigger.payload.<key>}} one level deep, so string templates in
      // workflow steps can only read scalars that sit at the payload root.
      // Keep these in sync with the nested objects below.
      first_name: nameParts.first,
      last_name: nameParts.last,
      email,
      phone,
      industry,
      monthly_revenue: monthlyRevenue || '',
      message,
      page: attribution.page || '',
      sms_consent: smsConsent,
      contact: {
        name,
        first_name: nameParts.first,
        last_name: nameParts.last,
        email,
        phone,
        phone_as_entered: phoneRaw,
        sms_consent: smsConsent,
        // Consent evidence is stored only when consent was actually given.
        sms_consent_text: smsConsent ? clean(input.smsConsentText, 600) || SMS_CONSENT_TEXT : '',
        sms_consent_timestamp: smsConsent ? clean(input.smsConsentTimestamp, 40) || now : '',
      },
      business: {
        industry,
        monthly_revenue: monthlyRevenue || '',
      },
      message,
      attribution,
      diagnostics: {
        // Kept out of the diagnostic pipeline on purpose: contact inquiries are
        // never scored or qualified.
        scored: false,
        qualification_tier: null,
      },
    },
  };
}

export async function handler(event, options = {}) {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  let input;
  try {
    input = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (input && typeof input === 'object' && clean(input.companyWebsite, 200)) {
    return json(200, { ok: true, submissionId: null, mode: 'filtered' });
  }

  const built = buildPayload(input);
  if (built.error) return json(400, { error: built.error });

  const webhookUrl = process.env.VOTEL_CONTACT_WEBHOOK_URL;
  const webhookToken = process.env.VOTEL_CONTACT_WEBHOOK_TOKEN;

  if (!webhookUrl) {
    const isLocalDev =
      process.env.CONTEXT === 'dev' ||
      process.env.CONTEXT === 'test' ||
      process.env.NETLIFY_DEV === 'true';
    if (isLocalDev) {
      return json(200, {
        ok: true,
        mode: 'local-mock',
        submissionId: built.payload.submission_id,
      });
    }
    return json(503, {
      error: 'Message delivery is temporarily unavailable. Please email support@lillianmgmt.com or call (888) 725-8040.',
    });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
      },
      body: JSON.stringify(built.payload),
      signal: AbortSignal.timeout(options.timeoutMs || DEFAULT_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`provider_status_${response.status}`);
    return json(200, { ok: true, submissionId: built.payload.submission_id });
  } catch (error) {
    console.error('Contact inquiry delivery failed', {
      reason: error?.name === 'TimeoutError' ? 'timeout' : 'provider_error',
    });
    return json(502, {
      error: 'We could not send your message. Please email support@lillianmgmt.com or call (888) 725-8040.',
    });
  }
}

export default async (request) => {
  const result = await handler({
    httpMethod: request.method,
    body: await request.text(),
  });
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
};
