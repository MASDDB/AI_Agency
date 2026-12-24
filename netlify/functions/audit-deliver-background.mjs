// Netlify background function: the CRM hand-off happens here, after the prospect
// already has their answer. Fifteen-minute budget instead of the synchronous cap.
//
// Guard: the job must name a submission this site actually stored, and one that has
// not already been delivered. That makes a replayed call a no-op and means a forged
// body cannot create a lead.
import { deliverToCrm, isAlreadyDelivered, verifyJobSignature } from './lib/hiddenProfitDelivery.mjs';

async function run(job) {
  const payloadJson = typeof job?.payloadJson === 'string' ? job.payloadJson : '';
  if (!payloadJson) {
    console.error('Hidden Profit delivery job rejected', { reason: 'missing_payload' });
    return { statusCode: 400, body: 'missing payload' };
  }
  const secret = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN || '';
  if (!verifyJobSignature(payloadJson, job?.sig, secret)) {
    console.error('Hidden Profit delivery job rejected', { reason: 'bad_signature' });
    return { statusCode: 401, body: 'bad signature' };
  }
  let payload;
  try {
    payload = JSON.parse(payloadJson);
  } catch {
    return { statusCode: 400, body: 'invalid payload' };
  }
  const submissionId = payload?.submission_id || '';
  if (!submissionId) {
    console.error('Hidden Profit delivery job rejected', { reason: 'missing_submission_id' });
    return { statusCode: 400, body: 'missing submission id' };
  }
  // Best effort only. A ledger that cannot be read must not stop a prospect's
  // record reaching the CRM; it only prevents an obvious repeat.
  if (await isAlreadyDelivered(submissionId)) {
    console.log('Hidden Profit delivery skipped', { reason: 'already_delivered', submissionId });
    return { statusCode: 200, body: 'already delivered' };
  }

  const webhookUrl = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('Hidden Profit delivery job failed', { reason: 'webhook_url_missing', submissionId });
    return { statusCode: 500, body: 'not configured' };
  }

  const started = Date.now();
  try {
    const receipt = await deliverToCrm(payload, {
      webhookUrl,
      webhookToken: process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN,
    });
    console.log('Hidden Profit delivered', {
      submissionId,
      durationMs: Date.now() - started,
      runId: receipt?.runId || null,
      leadCreated: receipt?.lead_created === true,
    });
    return { statusCode: 200, body: 'delivered' };
  } catch (error) {
    console.error('Hidden Profit delivery job failed', {
      submissionId,
      durationMs: Date.now() - started,
      status: error?.providerStatus || null,
      reason: error?.message || 'delivery_failed',
    });
    return { statusCode: 502, body: 'delivery failed' };
  }
}

// Background functions accept the classic signature; the default export keeps the
// same file usable by the v2 runtime.
export const handler = async (event) => {
  let job = {};
  try {
    job = JSON.parse(event?.body || '{}');
  } catch {
    return { statusCode: 400, body: 'invalid json' };
  }
  return run(job);
};

export default async (request) => {
  let job = {};
  try {
    job = JSON.parse(await request.text());
  } catch {
    return new Response('invalid json', { status: 400 });
  }
  const result = await run(job);
  return new Response(result.body, { status: result.statusCode });
};
