import { getStore } from '@netlify/blobs';

const RESULT_STORE_NAME = 'hidden-profit-results';
const REPORT_TOKEN_STORE_NAME = 'hidden-profit-report-tokens';
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store, max-age=0',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
  },
  body: JSON.stringify(body),
});

/**
 * Public read of one archived Hidden Profit Check-Up, addressed by an unguessable token.
 *
 * Deliberately narrow: internal qualification tier, priority score and reasons are never
 * returned. The token is a capability: whoever holds it can read the report, so it is
 * generated server-side, never derived from the submission id, and never listed.
 */
export async function handler(event) {
  if (event.httpMethod !== 'GET') return json(405, { error: 'Method not allowed' });

  const token = (event.queryStringParameters?.token || '').trim();
  if (!token || !TOKEN_PATTERN.test(token)) return json(400, { error: 'Invalid report token' });

  try {
    const tokens = getStore(REPORT_TOKEN_STORE_NAME);
    const pointer = await tokens.get(token, { type: 'json' });
    if (!pointer?.submissionId) return json(404, { error: 'Report not found' });

    const results = getStore(RESULT_STORE_NAME);
    const record = await results.get(pointer.submissionId, { type: 'json' });
    if (!record) return json(404, { error: 'Report not found' });

    const scoreType = record.scoreType || 'Hidden Profit Recovery Score';
    const goal = scoreType === 'Business Freedom Score' ? 'business_freedom' : 'recover_hidden_profits';

    return json(200, {
      ok: true,
      report: {
        lead: record.lead || {},
        answers: record.answers || {},
        assessmentVariant: record.assessmentVariant || 'goal',
        adaptivePath: record.adaptivePath || '',
        goal,
        scoreType,
        score: record.primaryScore ?? record.recoveryScore ?? record.businessFreedomScore ?? null,
        recommendedMission: record.recommendedMission || '',
        primaryOpportunity: record.primaryOpportunity || '',
        submittedAt: record.submittedAt || pointer.createdAt || null,
        // Profit Detective 2.0 fields, present only for pd2 submissions:
        pd2: record.pd2 || null,
        recommendedPackage: record.recommendedPackage || null,
        // Archived at submission: the report must show the number the owner saw,
        // not one recomputed with a model that has since been tuned.
        estimate: record.estimate || null,
      },
    });
  } catch (error) {
    console.error('Hidden Profit report read failed', { reason: error?.message || 'storage_error' });
    return json(503, { error: 'Report is temporarily unavailable' });
  }
}

export default async (request) => {
  const url = new URL(request.url);
  const result = await handler({
    httpMethod: request.method,
    queryStringParameters: Object.fromEntries(url.searchParams.entries()),
  });
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
};
