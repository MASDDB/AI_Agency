import { getStore } from '@netlify/blobs';

// Shared reconciliation logic. Lives in a subdirectory so Netlify deploys it as a module,
// not as its own function. Used by two entry points:
//   reconcile-submissions.mjs  — the nightly schedule
//   reconcile-run.mjs          — the manual, token-protected run (dry-run capable)

export const RESULT_STORE_NAME = 'hidden-profit-results';
export const MIN_AGE_HOURS = 1;
export const MAX_AGE_DAYS = 30;
export const DEFAULT_TIMEOUT_MS = 10000;

/** Pure selector. entries: [{ key, record }] */
export function selectReconcilable(entries, nowIso, options = {}) {
  const minAgeHours = options.minAgeHours ?? MIN_AGE_HOURS;
  const maxAgeDays = options.maxAgeDays ?? MAX_AGE_DAYS;
  const now = new Date(nowIso).getTime();

  return entries.filter(({ record }) => {
    if (!record || typeof record !== 'object') return false;
    if (record.crmDelivered === true) return false;
    if (record.reconciledAt) return false;
    if (!record.webhookPayload || typeof record.webhookPayload !== 'object') return false;

    const submitted = Date.parse(record.submittedAt || '');
    if (!Number.isFinite(submitted)) return false;

    const ageHours = (now - submitted) / 36e5;
    return ageHours >= minAgeHours && ageHours <= maxAgeDays * 24;
  });
}

async function listAllKeys(store) {
  const keys = [];
  // paginate:true yields an async iterable of pages; ListResult has blobs + directories (no cursor)
  for await (const page of store.list({ paginate: true })) {
    for (const blob of page.blobs || []) keys.push(blob.key);
  }
  return keys;
}

export async function runReconcile({ nowIso = new Date().toISOString(), dryRun = false } = {}) {
  const hookUrl = process.env.ZUOPS_RECONCILE_WEBHOOK_URL;
  if (!hookUrl) return { ok: true, skipped: true, reason: 'reconcile webhook not configured' };

  const store = getStore(RESULT_STORE_NAME);
  const keys = await listAllKeys(store);

  const entries = [];
  for (const key of keys) {
    const record = await store.get(key, { type: 'json' });
    entries.push({ key, record });
  }

  const candidates = selectReconcilable(entries, nowIso);
  const summary = {
    ok: true,
    skipped: false,
    dryRun,
    scanned: keys.length,
    candidates: candidates.length,
    delivered: 0,
    failed: 0,
    failures: [],
  };

  if (dryRun) {
    summary.wouldReplay = candidates.map(({ record }) => ({
      submissionId: record.submissionId || '',
      email: record.lead?.email || '',
      submittedAt: record.submittedAt || null,
      crmAttempts: record.crmAttempts || 0,
      crmLastError: record.crmLastError || null,
    }));
    return summary;
  }

  for (const { key, record } of candidates) {
    const submissionId = record.submissionId || key;
    try {
      const response = await fetch(hookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...record.webhookPayload,
          reconcile: true,
          reconciled_at: nowIso,
          prior_delivery_error: record.crmLastError || '',
        }),
        signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`provider_status_${response.status}`);
      const receipt = await response.json().catch(() => ({}));
      await store.setJSON(key, {
        ...record,
        reconciledAt: nowIso,
        reconcileRunId: receipt?.runId || null,
        crmDelivered: true,
        crmLastError: null,
      });
      summary.delivered += 1;
    } catch (error) {
      summary.failed += 1;
      if (summary.failures.length < 20) {
        summary.failures.push({
          submissionId,
          reason: error?.name === 'TimeoutError' ? 'timeout' : String(error?.message || 'failed'),
        });
      }
      try {
        await store.setJSON(key, {
          ...record,
          crmAttempts: (Number(record.crmAttempts) || 0) + 1,
          crmLastAttemptAt: nowIso,
          crmLastError: 'reconcile_failed',
        });
      } catch {
        // the next run will try again
      }
    }
  }

  return summary;
}
