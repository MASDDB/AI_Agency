import { runReconcile } from './lib/reconcile-core.mjs';

// Nightly reconciliation. Scheduled only — Netlify refuses direct HTTP calls to a scheduled
// function, so manual runs go through reconcile-run.mjs instead.
export const config = { schedule: '@daily' };

export default async () => {
  try {
    const summary = await runReconcile();
    console.log('Hidden Profit reconcile', JSON.stringify(summary));
    return new Response(JSON.stringify(summary), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Hidden Profit reconcile failed', { reason: error?.message || 'storage_error' });
    return new Response(JSON.stringify({ error: 'Reconcile unavailable' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
