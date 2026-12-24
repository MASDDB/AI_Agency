// Netlify background function: the CRM hand-off happens here, after the prospect
// already has their answer. Fifteen-minute budget instead of the synchronous cap.
//
// Guard: the job must name a submission this site actually stored, and one that has
// not already been delivered. That makes a replayed call a no-op and means a forged
// body cannot create a lead.
import { deliverToCrm, isAlreadyDelivered, recordExists } from './lib/hiddenProfitDelivery.mjs';

async function run(job) {
  const payload = job?.payload || null;
  const submissionId = payload?.submission_id || job?.submissionId || '';
  if (!submissionId) {
    console.error('Hidden Profit delivery job rejected', { reason: 'missing_submission_id' });
    return { statusCode: 400, body: 'missing submission id' };
  }
  if (!(await recordExists(submissionId))) {
    console.error('Hidden Profit delivery job rejected', { reason: 'unknown_submission', submissionId });
    return { statusCode: 404, body: 'unknown submission' };
  }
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
