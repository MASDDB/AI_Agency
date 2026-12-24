// Shared CRM delivery plumbing for the Hidden Profit Check-Up.
//
// It lives here so the submit function and the background delivery function act
// on exactly the same code: same store, same ledger fields, same timeout semantics.
import { createHmac, timingSafeEqual } from 'node:crypto';

const RESULT_STORE_NAME = 'hidden-profit-results';
export const DELIVERY_TIMEOUT_MS = 120_000;

// Records whether the CRM actually took delivery. The daily reconcile job reads this
// flag, so a silent webhook failure leaves a trace instead of a vanished prospect.
export async function markDelivery(submissionId, patch) {
  try {
    const { getStore } = await import('@netlify/blobs');
    const store = getStore(RESULT_STORE_NAME);
    const record = await store.get(submissionId, { type: 'json' });
    if (!record) return;
    await store.setJSON(submissionId, {
      ...record,
      crmDelivered: patch.ok === true,
      crmDeliveryState: patch.ok === true ? 'delivered' : String(patch.state || 'failed'),
      crmRunId: patch.runId || record.crmRunId || null,
      crmLeadCreated: patch.ok === true ? patch.leadCreated === true : record.crmLeadCreated,
      crmAttempts: (Number(record.crmAttempts) || 0) + 1,
      crmLastAttemptAt: new Date().toISOString(),
      crmLastError: patch.ok ? null : String(patch.error || 'delivery_failed'),
    });
  } catch (error) {
    console.error('Hidden Profit delivery record update failed', { reason: error?.message || 'storage_error' });
  }
}

export async function recordExists(submissionId) {
  try {
    const { getStore } = await import('@netlify/blobs');
    const store = getStore(RESULT_STORE_NAME);
    const record = await store.get(submissionId, { type: 'json' });
    return Boolean(record);
  } catch {
    return false;
  }
}

export async function isAlreadyDelivered(submissionId) {
  try {
    const { getStore } = await import('@netlify/blobs');
    const store = getStore(RESULT_STORE_NAME);
    const record = await store.get(submissionId, { type: 'json' });
    return record?.crmDelivered === true;
  } catch {
    return false;
  }
}

// One place that talks to the CRM. Throws with providerStatus set when the CRM
// answers with an error status, so the caller can tell "rejected" from "slow".
export async function deliverToCrm(payload, { webhookUrl, webhookToken, timeoutMs = DELIVERY_TIMEOUT_MS } = {}) {
  if (!webhookUrl) throw new Error('webhook_url_missing');
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const receipt = await response.json().catch(() => ({}));
  if (!response.ok) {
    await markDelivery(payload.submission_id, { ok: false, error: `provider_status_${response.status}` });
    const error = new Error(`provider_status_${response.status}`);
    error.providerStatus = response.status;
    throw error;
  }
  await markDelivery(payload.submission_id, {
    ok: true,
    runId: receipt?.runId || null,
    leadCreated: receipt?.lead_created === true,
  });
  return receipt;
}

// Production has the webhook URL but no separate token, so the token is optional
// and the URL — never exposed to a browser — is the guaranteed shared secret.
// Both functions call this, so they always agree on the key.
export function dispatchSecret() {
  return process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN || process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL || '';
}

// The dispatch carries its own proof. Reading the blob store inside a background
// invocation turned out to be unreliable, so the job is authenticated instead of
// looked up: sign the exact serialized payload with a secret both functions hold.
export function signJob(payloadJson, secret) {
  return createHmac('sha256', secret).update(payloadJson).digest('hex');
}

export function verifyJobSignature(payloadJson, signature, secret) {
  if (!secret || !payloadJson || !signature) return false;
  const expected = signJob(payloadJson, secret);
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
