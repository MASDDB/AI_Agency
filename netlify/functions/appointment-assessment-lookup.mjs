import { getStore } from '@netlify/blobs';

const RESULT_STORE_NAME = 'hidden-profit-results';
const EMAIL_INDEX_STORE_NAME = 'hidden-profit-email-index';

// Hidden Profit assessment lookup.
//
// Reads the assessment this site stored in Netlify Blobs when the Check-Up was submitted:
// an email index -> submission id -> the saved record. It never talked to Votel; the only
// thing it carried was that vendor's name on an environment variable, now renamed.

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

export function extractEmail(input) {
  const queue = [input];
  const visited = new Set();

  while (queue.length) {
    const candidate = queue.shift();
    if (!candidate || typeof candidate !== 'object' || visited.has(candidate)) continue;
    visited.add(candidate);

    if (Array.isArray(candidate)) {
      queue.push(...candidate);
      continue;
    }

    const direct = normalizeEmail(candidate.email || candidate.contact_email || candidate.contactEmail);
    if (direct) return direct;

    if (String(candidate.key || '').toLowerCase() === 'email') {
      const mapped = normalizeEmail(candidate.value || candidate.valueOrVariable);
      if (mapped) return mapped;
    }

    for (const key of ['data', 'contact', 'payload', 'body', 'fields', 'values']) {
      if (candidate[key]) queue.push(candidate[key]);
    }
  }

  return '';
}

// Called by the CRM (an automation step, or the agent handling a booked call) to fetch
// a prospect's completed assessment by email. The token is shared with whoever calls it.
//
// Zuops sends custom headers from a webhook step, so both shapes are accepted:
//   Authorization: Bearer <token>
//   X-Webhook-Token: <token>
function presentedToken(request) {
  const headers = request.headers || {};
  const auth = headers.authorization || headers.Authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return (headers['x-webhook-token'] || headers['X-Webhook-Token'] || '').trim();
}

function authorized(request) {
  const expected = (process.env.ZUOPS_APPOINTMENT_LOOKUP_TOKEN || '').trim();
  if (!expected) return false;
  const presented = presentedToken(request);
  if (!presented || presented.length !== expected.length) return false;
  // constant-time compare: a length check first, then every byte
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) diff |= presented.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  if (!authorized(event)) return json(401, { error: 'Unauthorized' });

  let input;
  try {
    input = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  const email = extractEmail(input);
  if (!email) return json(400, { error: 'Email is required' });

  try {
    const index = getStore(EMAIL_INDEX_STORE_NAME);
    const pointer = await index.get(email, { type: 'json' });
    if (!pointer?.submissionId) return json(404, { found: false, error: 'No completed assessment found for this email' });

    const results = getStore(RESULT_STORE_NAME);
    const record = await results.get(pointer.submissionId, { type: 'json' });
    if (!record) return json(404, { found: false, error: 'Assessment record is unavailable' });

    return json(200, {
      found: true,
      email,
      submissionId: record.submissionId,
      submittedAt: record.submittedAt,
      lead: record.lead,
      answers: record.answers,
      assessmentGoal: record.assessmentGoal,
      scoreType: record.scoreType,
      primaryScore: record.primaryScore,
      recoveryScore: record.recoveryScore,
      businessFreedomScore: record.businessFreedomScore,
      recommendedMission: record.recommendedMission,
      primaryOpportunity: record.primaryOpportunity,
      modeledOpportunityLow: record.modeledOpportunityLow,
      modeledOpportunityHigh: record.modeledOpportunityHigh,
      industry: record.industry,
      revenueRange: record.revenueRange,
      qualificationTier: record.qualificationTier,
      qualificationReasons: record.qualificationReasons,
      submissionVersion: record.submissionVersion,
    });
  } catch (error) {
    console.error('Appointment assessment lookup failed', { reason: error?.message || 'lookup_error' });
    return json(503, { error: 'Assessment lookup unavailable' });
  }
}

export default async (request) => {
  const result = await handler({
    httpMethod: request.method,
    headers: Object.fromEntries(request.headers.entries()),
    body: await request.text(),
  });
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
};
