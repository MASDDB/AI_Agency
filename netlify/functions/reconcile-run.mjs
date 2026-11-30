import { runReconcile } from './lib/reconcile-core.mjs';

// Manual trigger for the reconciliation job. Exists because Netlify will not accept direct HTTP
// calls to a scheduled function. Call it to test the job, or to repair a day the schedule missed.
//
//   POST /.netlify/functions/reconcile-run            -> run now
//   POST /.netlify/functions/reconcile-run?dry_run=1  -> report what it would replay, send nothing
//
// If RECONCILE_TOKEN is set, the caller must present it:
//   Authorization: Bearer <token>

const json = (statusCode, body) =>
  new Response(JSON.stringify(body), {
    status: statusCode,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

function authorized(request) {
  const expected = (process.env.RECONCILE_TOKEN || '').trim();
  if (!expected) return true; // no token configured: idempotent action, sends no messages
  const auth = request.headers.get('authorization') || '';
  const header = auth.startsWith('Bearer ') ? auth.slice(7).trim() : request.headers.get('x-webhook-token') || '';
  const presented = header.trim();
  if (!presented || presented.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) diff |= presented.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

// Default export (v2 signature): Netlify hands Blobs context to this form, but not to the older
// `export const handler = (event)` form. audit-submit.mjs uses the same shape for that reason.
export default async (request) => {
  if (!['POST', 'GET'].includes(request.method)) return json(405, { error: 'Method not allowed' });
  if (!authorized(request)) return json(401, { error: 'Unauthorized' });

  const dryRun = new URL(request.url).searchParams.get('dry_run') === '1';
  try {
    return json(200, await runReconcile({ dryRun }));
  } catch (error) {
    console.error('Hidden Profit reconcile run failed', { reason: error?.message || 'storage_error' });
    return json(503, { error: 'Reconcile unavailable' });
  }
};
