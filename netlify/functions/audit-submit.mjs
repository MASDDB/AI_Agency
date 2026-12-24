import { createHash, randomBytes } from 'node:crypto';
import { signJob } from './lib/hiddenProfitDelivery.mjs';

const SUBMISSION_VERSION = 'hidden-profit-v1';
const GOAL_SUBMISSION_VERSION = 'hidden-profit-v2';
const SOURCE = 'lillianmgmt.com/hidden-profit';
const MAX_ANSWERS_BYTES = 12_000;
const DEFAULT_TIMEOUT_MS = 20_000;
const EXPERIMENT_ID = 'hidden_profit_quiz_v1';
const RESULT_STORE_NAME = 'hidden-profit-results';
const EMAIL_INDEX_STORE_NAME = 'hidden-profit-email-index';
const REPORT_TOKEN_STORE_NAME = 'hidden-profit-report-tokens';
const CONSENT_TEXT = 'I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC. Optional marketing text/call consent is separately selected. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to opt out or HELP for help.';

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

function clean(value, max = 500) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizePhone(value) {
  if (!value) return '';
  const digits = String(value).replace(/\D/g, '');
  if (/^[2-9][0-9]{2}[2-9][0-9]{6}$/.test(digits)) return `+1${digits}`;
  return null;
}

function stableValue(value) {
  if (Array.isArray(value)) return value.map(stableValue);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stableValue(value[key])]));
  }
  return value;
}

function compactAnswers(answers) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return {};
  const result = {};
  for (const [key, value] of Object.entries(answers)) {
    const safeKey = clean(key, 80);
    if (!safeKey) continue;
    result[safeKey] = Array.isArray(value)
      ? value.slice(0, 20).map((item) => clean(item, 120))
      : clean(value, 300);
  }
  return stableValue(result);
}

function numberInRange(value, min, max) {
  if (value === '' || value === null || value === undefined || typeof value === 'boolean') return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max ? number : null;
}

function submissionId(email, answers, version, experimentId, variant) {

  return createHash('sha256')
    .update(`${email}\n${version}\n${experimentId}\n${variant}\n${JSON.stringify(stableValue(answers))}`)
    .digest('hex');
}

export function buildPayload(input) {
  const lead = input?.leadCapture || {};
  const firstName = clean(lead.firstName, 100);
  const lastName = clean(lead.lastName, 100);
  const companyName = clean(lead.companyName, 200);
  const email = clean(lead.email, 320).toLowerCase();
  const phone = normalizePhone(lead.phone);
  const website = clean(lead.website, 300);

  if (!firstName || !companyName || !email) {
    return { error: 'First name, company name, and email are required' };
  }
  if (!validEmail(email)) return { error: 'A valid email is required' };
  if (phone === null || !phone) return { error: 'A valid 10-digit US phone number is required' };

  if (Buffer.byteLength(JSON.stringify(input?.answers || {}), 'utf8') > MAX_ANSWERS_BYTES) {
    return { error: 'Assessment answers are too large' };
  }

  const answers = compactAnswers(input?.answers);
  const scores = input?.scores || {};
  const estimate = input?.hiddenProfitEstimate || {};
  const aiReadiness = numberInRange(scores.aiReadiness, 0, 100);
  const recoveryScore = scores.recoveryScore === null || scores.recoveryScore === undefined ? null : numberInRange(scores.recoveryScore, 0, 100);
  const exitReadiness = scores.exitReadiness === null || scores.exitReadiness === undefined ? null : numberInRange(scores.exitReadiness, 0, 100);
  const primaryScore = scores.primaryScore === null || scores.primaryScore === undefined ? null : numberInRange(scores.primaryScore, 0, 100);
  const businessFreedomScore = scores.businessFreedomScore === null || scores.businessFreedomScore === undefined ? null : numberInRange(scores.businessFreedomScore, 0, 100);
  const scoreType = clean(scores.scoreType, 80);
  const assessmentGoal = clean(input?.adaptive_path, 80);
  const estimateLow = numberInRange(estimate.annualLow, 0, 1_000_000_000);
  const estimateHigh = numberInRange(estimate.annualHigh, 0, 1_000_000_000);
  if ((scores.aiReadiness !== null && scores.aiReadiness !== undefined && aiReadiness === null) || (scores.recoveryScore !== null && scores.recoveryScore !== undefined && recoveryScore === null) || (scores.primaryScore !== null && scores.primaryScore !== undefined && primaryScore === null) || (scores.businessFreedomScore !== null && scores.businessFreedomScore !== undefined && businessFreedomScore === null) || [estimateLow, estimateHigh].some((value) => value === null) || (scores.exitReadiness !== null && scores.exitReadiness !== undefined && exitReadiness === null)) {
    return { error: 'Assessment scores or estimates are invalid' };
  }

  const version = clean(input?.submissionVersion, 80) || SUBMISSION_VERSION;
  if (![SUBMISSION_VERSION, GOAL_SUBMISSION_VERSION].includes(version)) return { error: 'Unsupported submission version' };
  const experimentId = clean(input?.experiment_id, 80);
  const variant = clean(input?.variant, 10);
  const validVariant = version === GOAL_SUBMISSION_VERSION ? variant === 'goal' : ['a', 'b'].includes(variant);
  if (experimentId !== EXPERIMENT_ID && experimentId !== 'hidden_profit_quiz_v2_goal_routed') return { error: 'Assessment experiment metadata is invalid' };
  if (!validVariant) return { error: 'Assessment experiment metadata is invalid' };

  const primaryLeak = input?.primaryLeak || {};
  const mission = input?.recommendedMission || input?.recommendedMissions?.[0] || {};
  const attribution = input?.attribution || {};
  const consent = input?.consent || {};
  if (consent.resultsEmail !== true) return { error: 'Email consent is required to deliver assessment results' };
  if ((consent.sms === true || consent.call === true) && !phone) {
    return { error: 'A valid phone number is required for phone communication consent' };
  }
  const answersJson = JSON.stringify(answers);

  return {
    payload: {
      event_type: 'hidden_profit_checkup.completed',
      submission_id: submissionId(email, answers, version, experimentId, variant),
      submission_version: version,
      experiment_id: experimentId,
      variant,
      source: SOURCE,
      submitted_at: new Date().toISOString(),
      first_name: firstName,
      last_name: lastName,
      company_name: companyName,
      email,
      phone: phone || '',
      website,
      adaptive_path: assessmentGoal,
      assessment_goal: assessmentGoal,
      score_type: scoreType,
      primary_score: primaryScore,
      business_freedom_score: businessFreedomScore,
      industry: clean(answers.industry, 100),
      revenue_range: clean(answers.revenueRange || answers.annualRevenue, 100),
      ai_readiness_score: aiReadiness,
      hidden_profit_recovery_score: recoveryScore,
      exit_readiness_score: exitReadiness,
      hidden_profit_estimate_low: estimateLow,
      hidden_profit_estimate_high: estimateHigh,
      primary_leak: clean(primaryLeak.title || primaryLeak.id, 200),
      recommended_mission: clean(mission.label || mission.id || mission, 200),
      qualification_tier: clean(input?.qualification?.tier, 20),
      priority_score: numberInRange(input?.qualification?.priorityScore, 0, 100),
      qualification_reasons: Array.isArray(input?.qualification?.reasons) ? input.qualification.reasons.slice(0, 10).map((reason) => clean(reason, 300)).join(' | ') : '',
      answers_json: answersJson,
      utm_source: clean(attribution.utm_source || attribution.source, 200),
      utm_medium: clean(attribution.utm_medium || attribution.medium, 200),
      utm_campaign: clean(attribution.utm_campaign || attribution.campaign, 200),
      consent_results_email: consent.resultsEmail === true,
      consent_sms: consent.sms === true,
      consent_call: consent.call === true,
      consent_text: clean(input?.consentText, 1_000) || CONSENT_TEXT,
      consent_timestamp: clean(input?.consentTimestamp, 80) || new Date().toISOString(),
      // Profit Detective 2.0: deterministic engine output stored verbatim for the
      // report read + CRM. Never recomputed server-side (single source: client engine).
      pd2_scores: input?.pd2?.scores ? JSON.stringify(input.pd2.scores) : '',
      pd2_overall: numberInRange(input?.pd2?.overall, 0, 100),
      pd2_primary_weakness: clean(input?.pd2?.primaryWeakness, 40) || 'unknown',
      pd2_scoring_version: clean(input?.pd2?.scoringVersion, 40),
      // A blank package is what made the CRM print its own raw token
      // "{pd2_recommended_package}" into the lead. "none" is the honest value: no
      // package was recommended, and pd2_next_action carries the routing decision.
      pd2_recommended_package: clean(input?.recommendation?.primary, 40) || 'none',
      pd2_recommendation_version: clean(input?.recommendation?.version, 40),
      pd2_recommendation_confidence: clean(input?.recommendation?.confidence, 20),
      pd2_next_action: clean(input?.recommendation?.nextAction, 60) || 'manual_review',
      estimate_model: clean(input?.estimateModel, 40),
    },
  };
}

async function persistResultRecord(input, payload) {
  const isLocalDev = process.env.CONTEXT === 'dev' || process.env.CONTEXT === 'test' || process.env.NETLIFY_DEV === 'true';
  if (isLocalDev) return { status: 'local-mock' };

  try {
    const { getStore } = await import('@netlify/blobs');
    const store = getStore(RESULT_STORE_NAME);
    const answers = JSON.parse(payload.answers_json || '{}');

    // A returning prospect: the email index already points at an earlier submission.
    // Zuops deduplicates leads by email, so without this flag the second visit is invisible.
    let prior = null;
    try {
      const index = getStore(EMAIL_INDEX_STORE_NAME);
      prior = await index.get(payload.email, { type: 'json' });
    } catch {
      prior = null;
    }
    const isResubmission = Boolean(prior?.submissionId) && prior.submissionId !== payload.submission_id;
    const submissionCount = (Number(prior?.submissionCount) || 0) + 1;

    await store.setJSON(payload.submission_id, {
      lead: {
        firstName: payload.first_name,
        lastName: payload.last_name,
        companyName: payload.company_name,
        email: payload.email,
        phone: payload.phone,
        website: payload.website,
      },
      answers,
      consent: input?.consent || {},
      pd2: payload.pd2_scores ? { scores: JSON.parse(payload.pd2_scores || '{}'), overall: payload.pd2_overall, primaryWeakness: payload.pd2_primary_weakness, scoringVersion: payload.pd2_scoring_version } : null,
      recommendedPackage: payload.pd2_recommended_package || null,
      recommendationVersion: payload.pd2_recommendation_version || null,
      assessmentVariant: payload.variant,
      adaptivePath: payload.adaptive_path || '',
      assessmentGoal: payload.assessment_goal || payload.adaptive_path || '',
      scoreType: payload.score_type || '',
      primaryScore: payload.primary_score,
      recoveryScore: payload.hidden_profit_recovery_score,
      businessFreedomScore: payload.business_freedom_score,
      scoreLabel: payload.score_type || '',
      recommendedMission: payload.recommended_mission,
      primaryOpportunity: payload.primary_leak,
      modeledOpportunityLow: payload.hidden_profit_estimate_low,
      modeledOpportunityHigh: payload.hidden_profit_estimate_high,
      industry: payload.industry,
      revenueRange: payload.revenue_range,
      qualificationTier: payload.qualification_tier,
      qualificationReasons: payload.qualification_reasons,
      submissionVersion: payload.submission_version,
      submissionId: payload.submission_id,
      submittedAt: payload.submitted_at,
      isResubmission,
      priorSubmissionId: prior?.submissionId || '',
      submissionCount,
      crmDelivered: false,
      crmRunId: null,
      crmLeadCreated: null,
      crmAttempts: 0,
      crmLastAttemptAt: null,
      crmLastError: null,
      reconciledAt: null,
      // The number the owner was shown, archived at submission. The report serves
      // this instead of recomputing, so tuning the model cannot rewrite a report
      // that has already been sent to a prospect or their accountant.
      estimate: input?.hiddenProfitEstimate ? {
        low: Number(input.hiddenProfitEstimate.annualLow) || 0,
        high: Number(input.hiddenProfitEstimate.annualHigh) || 0,
        label: clean(input.hiddenProfitEstimate.confidenceLabel, 300),
        breakdown: Array.isArray(input.hiddenProfitEstimate.breakdown)
          ? input.hiddenProfitEstimate.breakdown.slice(0, 8).map((item) => ({
            id: clean(item?.id, 40),
            title: clean(item?.title, 120),
            amountLow: Number(item?.amountLow) || 0,
            amountHigh: Number(item?.amountHigh) || 0,
            detail: clean(item?.detail, 300),
          }))
          : [],
        model: clean(input?.estimateModel, 40) || 'unknown',
        archivedAt: payload.submitted_at,
      } : null,
      webhookPayload: payload,
    });
    const emailIndex = getStore(EMAIL_INDEX_STORE_NAME);
    await emailIndex.setJSON(payload.email, {
      submissionId: payload.submission_id,
      updatedAt: payload.submitted_at,
      submissionCount,
    });
    return { status: 'stored', isResubmission, priorSubmissionId: prior?.submissionId || '' };
  } catch (error) {
    console.error('Hidden Profit result persistence failed', { reason: error?.message || 'storage_error' });
    return { status: 'failed' };
  }
}

// Records whether the CRM actually took delivery. The daily reconcile job reads this flag,
// so a silent webhook failure leaves a trace instead of a vanished prospect.
async function markDelivery(submissionId, patch) {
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

async function issueReportToken(payload, origin) {
  const isLocalDev = process.env.CONTEXT === 'dev' || process.env.CONTEXT === 'test' || process.env.NETLIFY_DEV === 'true';
  if (isLocalDev) return null;

  try {
    const { getStore } = await import('@netlify/blobs');
    const token = randomBytes(18).toString('base64url');
    const store = getStore(REPORT_TOKEN_STORE_NAME);
    await store.setJSON(token, {
      submissionId: payload.submission_id,
      createdAt: payload.submitted_at,
    });
    const base = (process.env.URL || origin || 'https://lillianmgmt.com').replace(/\/$/, '');
    return { token, url: `${base}/checkup/report/${token}` };
  } catch (error) {
    console.error('Hidden Profit report token issue failed', { reason: error?.message || 'token_error' });
    return null;
  }
}

export async function handler(event, options = {}) {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  let input;
  try {
    input = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  const built = buildPayload(input);
  if (built.error) return json(400, { error: built.error });

  const persistence = await persistResultRecord(input, built.payload);
  if (persistence.status === 'failed') return json(503, { error: 'We could not archive your assessment results yet. Please try again.' });

  const report = persistence.status === 'stored' ? await issueReportToken(built.payload, event.headers?.origin) : null;

  const webhookUrl = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL;
  const webhookToken = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN;
  if (!webhookUrl) {
    const isLocalDev = process.env.CONTEXT === 'dev' || process.env.CONTEXT === 'test' || process.env.NETLIFY_DEV === 'true';
    if (isLocalDev) return json(200, { ok: true, mode: 'local-mock', submissionId: built.payload.submission_id, reportToken: report?.token || null, reportUrl: report?.url || null });
    return json(503, { error: 'Assessment intake is temporarily unavailable' });
  }

  // The provider call is the slow step: 2.5s warm, 17-24s on a cold automation, and
  // blocking the prospect's request on it is what left the quiz on "Saving Results".
  // Handing it to context.waitUntil was tried and does NOT keep the work alive on
  // this runtime: the response returned in 1.1s and the lead was never created. So
  // delivery stays inside the request. The wait is made tolerable in the client
  // (progress copy after four seconds, a real abort message) and capped below the
  // platform ceiling here, with a timeout becoming "pending" rather than a failure.
  // The report is issued above this call, so its link travels with the payload. The CRM's
  // automation uses it to email the results the prospect consented to receive; without it the
  // automation can only say a result exists, not where it is.
  const jobPayload = {
    ...built.payload,
    report_url: report?.url || '',
    report_token: report?.token || '',
    is_resubmission: persistence.isResubmission === true,
    prior_submission_id: persistence.priorSubmissionId || '',
    submission_count: persistence.submissionCount || 1,
  };

  // Preferred path: hand the CRM call to the background function, answer at once.
  // The record and report link are already written, so nothing the prospect sees
  // depends on how long the CRM takes.
  if (typeof options.dispatch === 'function') {
    try {
      const status = await options.dispatch(jobPayload);
      if (status >= 200 && status < 300) {
        console.log('Hidden Profit delivery dispatched', { submissionId: built.payload.submission_id, status });
        return json(200, {
          ok: true,
          delivery: 'queued',
          submissionId: built.payload.submission_id,
          reportToken: report?.token || null,
          reportUrl: report?.url || null,
          resubmission: persistence.isResubmission === true,
        });
      }
      console.error('Hidden Profit dispatch rejected', { status });
    } catch (error) {
      // Falling through to the inline call is deliberate: a dispatch that cannot be
      // made must not become a lost prospect.
      console.error('Hidden Profit dispatch failed', { reason: error?.message || 'dispatch_error' });
    }
  }

  const deliver = async () => {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
      },
      body: JSON.stringify(jobPayload),
      signal: AbortSignal.timeout(options.timeoutMs || DEFAULT_TIMEOUT_MS),
    });
    const receipt = await response.json().catch(() => ({}));
    if (!response.ok) {
      await markDelivery(built.payload.submission_id, { ok: false, error: `provider_status_${response.status}` });
      throw new Error(`provider_status_${response.status}`);
    }
    await markDelivery(built.payload.submission_id, {
      ok: true,
      runId: receipt?.runId || null,
      leadCreated: receipt?.lead_created === true,
    });
  };

  try {
    await deliver();
    return json(200, { ok: true, submissionId: built.payload.submission_id, reportToken: report?.token || null, reportUrl: report?.url || null, resubmission: persistence.isResubmission === true });
  } catch (error) {
    // Two different failures used to share one 502. They are not the same event:
    //  - the provider answered with an error status: nothing was created, the
    //    prospect should be told to retry;
    //  - our wait expired: the provider had already ACCEPTED the request and is
    //    still working, so the record, the report and the CRM side effects all
    //    complete. Telling that prospect it failed sends them to re-submit and
    //    duplicate themselves.
    const timedOut = error?.name === 'TimeoutError' || /timeout/i.test(String(error?.message || ''));
    console.error('Hidden Profit intake delivery failed', { reason: timedOut ? 'timeout_after_accept' : 'provider_error' });
    if (timedOut) {
      await markDelivery(built.payload.submission_id, { ok: false, error: 'timeout_after_accept', state: 'unknown' });
      return json(200, {
        ok: true,
        delivery: 'pending',
        submissionId: built.payload.submission_id,
        reportToken: report?.token || null,
        reportUrl: report?.url || null,
        resubmission: persistence.isResubmission === true,
      });
    }
    await markDelivery(built.payload.submission_id, { ok: false, error: 'provider_error', state: 'failed' });
    return json(503, { error: 'We could not save your assessment yet. Please try again.' });
  }
}

async function dispatchToBackground(jobPayload) {
  const secret = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN || '';
  // Without a secret there is no way for the receiver to tell a real job from a
  // forged one, so we fall back to delivering inside the request instead.
  if (!secret) throw new Error('dispatch_secret_missing');
  const base = (process.env.URL || 'https://lillianmgmt.com').replace(/\/$/, '');
  const payloadJson = JSON.stringify(jobPayload);
  const response = await fetch(`${base}/.netlify/functions/audit-deliver-background`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ payloadJson, sig: signJob(payloadJson, secret) }),
    // A background function acknowledges immediately; this timeout only covers that ack.
    signal: AbortSignal.timeout(8_000),
  });
  return response.status;
}

export default async (request) => {
  const result = await handler(
    {
      httpMethod: request.method,
      body: await request.text(),
      headers: { origin: request.headers.get('origin') || '' },
    },
    { dispatch: dispatchToBackground },
  );
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
};
