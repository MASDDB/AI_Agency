const json = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  },
  body: JSON.stringify(body),
});

const SCORECARD_TABLE = 'laos_scorecard_leads';
const DEFAULT_CAPTURE_FUNCTION_URL = 'https://froghdvyetdnenazhnrn.supabase.co/functions/v1/scorecard-capture';
const DEFAULT_BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';
const DEFAULT_CONSENT_TEXT =
  'I agree to receive my scorecard results and follow-up communication from Lillian Management. I understand this is not legal, tax, investment, or financial advice.';

const maps = {
  annualRevenue: {
    'Under $500k': 58,
    '$500k–$1M': 66,
    '$1M–$3M': 74,
    '$3M–$5M': 76,
    '$5M–$10M': 74,
    '$10M+': 70,
  },
  leadResponseTime: {
    'Under 5 minutes': 98,
    'Within 1 hour': 82,
    'Same day': 58,
    'Next day': 28,
    'It depends / not sure': 38,
  },
  afterHoursHandling: {
    'They reach a live person': 95,
    'They leave a voicemail': 48,
    'They fill out a form': 55,
    'We usually miss them': 18,
    'Not sure': 30,
  },
  reactivationCadence: {
    'Yes, consistently': 95,
    'Sometimes': 68,
    'Rarely': 42,
    'No': 18,
    'Not sure': 28,
  },
  ownerDependence: {
    'It can run without me for weeks': 96,
    'It can run without me for a few days': 78,
    'I am needed most days': 52,
    'I am needed every day': 28,
    'The business depends heavily on me': 12,
  },
  documentationLevel: {
    'Yes, very well': 96,
    Somewhat: 74,
    'A few things are documented': 52,
    'Mostly in people’s heads': 24,
    No: 12,
  },
  financialCleanliness: {
    'Very clean and reviewed monthly': 95,
    'Mostly clean': 76,
    'Good enough but not buyer-ready': 54,
    Messy: 22,
    'Not sure': 30,
  },
  ebitdaAwareness: {
    Yes: 92,
    Somewhat: 68,
    'I’ve heard of it but haven’t calculated it': 40,
    No: 18,
    'Not sure': 26,
  },
  dataRoomStatus: {
    Yes: 95,
    Partially: 60,
    No: 22,
    'What is a data room?': 10,
  },
  exitTimeline: {
    'Within 12 months': 80,
    '1–3 years': 74,
    '3–5 years': 66,
    'More than 5 years': 58,
    'I just want more freedom and profit first': 54,
  },
};

const avg = (...values) => Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
const clamp = (value) => Math.max(0, Math.min(100, value));

const getScoreLabel = (score) => {
  if (score <= 39) return 'At Risk';
  if (score <= 59) return 'Leaking Value';
  if (score <= 74) return 'Building';
  if (score <= 89) return 'Buyer-Ready Potential';
  return 'Exit-Ready Operator';
};

const calculateResults = (answers) => {
  const hiddenProfitScore = clamp(
    avg(
      maps.leadResponseTime[answers.leadResponseTime],
      maps.afterHoursHandling[answers.afterHoursHandling],
      maps.reactivationCadence[answers.reactivationCadence],
      maps.annualRevenue[answers.annualRevenue],
    ),
  );

  const speedToLeadScore = clamp(
    avg(
      maps.leadResponseTime[answers.leadResponseTime],
      maps.afterHoursHandling[answers.afterHoursHandling],
      maps.reactivationCadence[answers.reactivationCadence],
    ),
  );

  const ownerDependencyScore = clamp(
    avg(
      maps.ownerDependence[answers.ownerDependence],
      maps.documentationLevel[answers.documentationLevel],
      maps.financialCleanliness[answers.financialCleanliness],
    ),
  );

  const systemsDocumentationScore = clamp(
    avg(
      maps.documentationLevel[answers.documentationLevel],
      maps.financialCleanliness[answers.financialCleanliness],
      maps.reactivationCadence[answers.reactivationCadence],
    ),
  );

  const exitReadinessScore = clamp(
    avg(
      maps.financialCleanliness[answers.financialCleanliness],
      maps.ebitdaAwareness[answers.ebitdaAwareness],
      maps.dataRoomStatus[answers.dataRoomStatus],
      maps.exitTimeline[answers.exitTimeline],
    ),
  );

  const scored = [
    ['Hidden Profit Score', hiddenProfitScore],
    ['Speed-to-Lead Score', speedToLeadScore],
    ['Owner Dependency Score', ownerDependencyScore],
    ['Systems & Documentation Score', systemsDocumentationScore],
    ['Exit Readiness Score', exitReadinessScore],
  ].sort((a, b) => a[1] - b[1]);

  const overallScore = clamp(avg(hiddenProfitScore, speedToLeadScore, ownerDependencyScore, systemsDocumentationScore, exitReadinessScore));
  const lowestScoreCategory = scored[0][0];
  const lowScoreCount = scored.filter(([, score]) => score < 50).length;

  let recommendedOffer;
  if (lowScoreCount >= 2) {
    recommendedOffer = '90-Day LAOS Partnership Plan';
  } else {
    recommendedOffer = {
      'Hidden Profit Score': 'Revenue Leak Fix Sprint',
      'Speed-to-Lead Score': '24/7 AI Receptionist Sprint',
      'Owner Dependency Score': 'Owner Freedom / Systems Sprint',
      'Systems & Documentation Score': 'Hardening Sprint',
      'Exit Readiness Score': 'Buyer-Ready Data Room Sprint',
    }[lowestScoreCategory];
  }

  return {
    hiddenProfitScore,
    speedToLeadScore,
    ownerDependencyScore,
    systemsDocumentationScore,
    exitReadinessScore,
    overallScore,
    scoreLabel: getScoreLabel(overallScore),
    lowestScoreCategory,
    recommendedOffer,
    topPriorityGaps: scored.slice(0, 3).map(([category]) => category),
  };
};

const requiredFields = [
  'firstName',
  'lastName',
  'businessName',
  'email',
  'phone',
  'businessType',
  'annualRevenue',
  'leadResponseTime',
  'afterHoursHandling',
  'reactivationCadence',
  'ownerDependence',
  'documentationLevel',
  'financialCleanliness',
  'ebitdaAwareness',
  'dataRoomStatus',
  'exitTimeline',
  'primaryGoal',
];

const getHeader = (headers, name) => {
  if (!headers) return '';
  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target) return value;
  }
  return '';
};

const getEnv = (...keys) => {
  for (const key of keys) {
    const value = process.env[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
};

const parseQueryParam = (event, key) =>
  event?.queryStringParameters?.[key] || event?.multiValueQueryStringParameters?.[key]?.[0] || '';

const buildTracking = (event, input) => {
  const headers = event?.headers || {};
  const referer = getHeader(headers, 'referer');
  let refererPath = '';

  if (referer) {
    try {
      refererPath = new URL(referer).pathname || '';
    } catch {
      refererPath = '';
    }
  }

  return {
    submittedFrom: input.sourcePath || refererPath || '/scorecard',
    referer,
    host: getHeader(headers, 'host'),
    origin: getHeader(headers, 'origin'),
    userAgent: getHeader(headers, 'user-agent'),
    forwardedFor: getHeader(headers, 'x-forwarded-for'),
    netlifySiteName: getHeader(headers, 'x-nf-site-name'),
    utmSource: input.utmSource || parseQueryParam(event, 'utm_source') || '',
    utmMedium: input.utmMedium || parseQueryParam(event, 'utm_medium') || '',
    utmCampaign: input.utmCampaign || parseQueryParam(event, 'utm_campaign') || '',
    utmTerm: input.utmTerm || parseQueryParam(event, 'utm_term') || '',
    utmContent: input.utmContent || parseQueryParam(event, 'utm_content') || '',
  };
};

const buildLeadPayload = (input, results, tracking) => ({
  firstName: input.firstName,
  lastName: input.lastName,
  businessName: input.businessName,
  email: input.email,
  phone: input.phone,
  businessType: input.businessType,
  annualRevenue: input.annualRevenue,
  allAnswers: {
    businessType: input.businessType,
    annualRevenue: input.annualRevenue,
    leadResponseTime: input.leadResponseTime,
    afterHoursHandling: input.afterHoursHandling,
    reactivationCadence: input.reactivationCadence,
    ownerDependence: input.ownerDependence,
    documentationLevel: input.documentationLevel,
    financialCleanliness: input.financialCleanliness,
    ebitdaAwareness: input.ebitdaAwareness,
    dataRoomStatus: input.dataRoomStatus,
    exitTimeline: input.exitTimeline,
    primaryGoal: input.primaryGoal,
  },
  hiddenProfitScore: results.hiddenProfitScore,
  speedToLeadScore: results.speedToLeadScore,
  ownerDependencyScore: results.ownerDependencyScore,
  systemsDocumentationScore: results.systemsDocumentationScore,
  exitReadinessScore: results.exitReadinessScore,
  overallScore: results.overallScore,
  scoreLabel: results.scoreLabel,
  lowestScoreCategory: results.lowestScoreCategory,
  recommendedOffer: results.recommendedOffer,
  topPriorityGaps: results.topPriorityGaps,
  createdAt: new Date().toISOString(),
  source: 'LAOS Scorecard',
  notificationEmail: process.env.NOTIFICATION_EMAIL || '',
  tracking,
});

const buildSupabaseRow = (input, results, tracking) => {
  const consentTimestamp = new Date().toISOString();
  return {
    source: 'LAOS Scorecard',
    source_path: tracking.submittedFrom || '/scorecard',
    first_name: input.firstName,
    last_name: input.lastName,
    business_name: input.businessName,
    email: input.email,
    phone: input.phone,
    business_type: input.businessType,
    annual_revenue: input.annualRevenue,
    lead_response_time: input.leadResponseTime,
    after_hours_handling: input.afterHoursHandling,
    reactivation_cadence: input.reactivationCadence,
    owner_dependence: input.ownerDependence,
    documentation_level: input.documentationLevel,
    financial_cleanliness: input.financialCleanliness,
    ebitda_awareness: input.ebitdaAwareness,
    data_room_status: input.dataRoomStatus,
    exit_timeline: input.exitTimeline,
    primary_goal: input.primaryGoal,
    consent: true,
    consent_text: input.consentText || DEFAULT_CONSENT_TEXT,
    consent_timestamp: consentTimestamp,
    answers: {
      businessType: input.businessType,
      annualRevenue: input.annualRevenue,
      leadResponseTime: input.leadResponseTime,
      afterHoursHandling: input.afterHoursHandling,
      reactivationCadence: input.reactivationCadence,
      ownerDependence: input.ownerDependence,
      documentationLevel: input.documentationLevel,
      financialCleanliness: input.financialCleanliness,
      ebitdaAwareness: input.ebitdaAwareness,
      dataRoomStatus: input.dataRoomStatus,
      exitTimeline: input.exitTimeline,
      primaryGoal: input.primaryGoal,
    },
    tracking,
    hidden_profit_score: results.hiddenProfitScore,
    speed_to_lead_score: results.speedToLeadScore,
    owner_dependency_score: results.ownerDependencyScore,
    systems_documentation_score: results.systemsDocumentationScore,
    exit_readiness_score: results.exitReadinessScore,
    overall_score: results.overallScore,
    score_label: results.scoreLabel,
    lowest_score_category: results.lowestScoreCategory,
    recommended_offer: results.recommendedOffer,
    top_priority_gaps: results.topPriorityGaps,
  };
};

const resolveSupabaseConfig = () => {
  const url = getEnv('SCORECARD_SUPABASE_URL', 'SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL', 'VITE_SUPABASE_URL');
  const serviceRoleKey = getEnv('SCORECARD_SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_SERVICE_ROLE_KEY');
  const anonKey = getEnv('SCORECARD_SUPABASE_ANON_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY', 'VITE_SUPABASE_ANON_KEY');
  const key = serviceRoleKey || anonKey;

  if (!url || !key) {
    return {
      enabled: false,
      reason: 'missing_env',
      url,
      key,
      authMode: 'none',
    };
  }

  return {
    enabled: true,
    url,
    key,
    authMode: serviceRoleKey ? 'service_role' : 'anon',
  };
};

const persistLeadToSupabase = async (row) => {
  const config = resolveSupabaseConfig();

  if (!config.enabled) {
    return persistLeadViaCaptureFunction(row);
  }

  try {
    const response = await fetch(`${config.url.replace(/\/$/, '')}/rest/v1/${SCORECARD_TABLE}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify(row),
    });

    const raw = await response.text();
    const payload = raw ? JSON.parse(raw) : null;

    if (!response.ok) {
      const message = payload?.message || payload?.error || `Supabase returned ${response.status}`;
      const fallback = await persistLeadViaCaptureFunction(row);
      if (fallback.status === 'stored') {
        return fallback;
      }
      return {
        status: 'failed',
        error: `${message}${fallback.error ? ` | capture fallback: ${fallback.error}` : ''}`,
        authMode: config.authMode,
        leadId: null,
      };
    }

    const inserted = Array.isArray(payload) ? payload[0] : payload;
    return {
      status: 'stored',
      error: null,
      authMode: config.authMode,
      leadId: inserted?.id || null,
    };
  } catch (error) {
    const fallback = await persistLeadViaCaptureFunction(row);
    if (fallback.status === 'stored') {
      return fallback;
    }
    return {
      status: 'failed',
      error: `${error instanceof Error ? error.message : 'Unknown Supabase storage error'}${fallback.error ? ` | capture fallback: ${fallback.error}` : ''}`,
      authMode: config.authMode,
      leadId: null,
    };
  }
};


const persistLeadViaCaptureFunction = async (row) => {
  const captureUrl = getEnv('SCORECARD_CAPTURE_FUNCTION_URL') || DEFAULT_CAPTURE_FUNCTION_URL;

  if (!captureUrl) {
    return {
      status: 'not_configured',
      error: 'Scorecard capture function URL not configured.',
      authMode: 'capture_function',
      leadId: null,
    };
  }

  try {
    const response = await fetch(captureUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row),
    });
    const raw = await response.text();
    const payload = raw ? JSON.parse(raw) : null;

    if (!response.ok || !payload?.ok) {
      return {
        status: 'failed',
        error: payload?.error || `Capture function returned ${response.status}`,
        authMode: 'capture_function',
        leadId: null,
      };
    }

    return {
      status: 'stored',
      error: null,
      authMode: 'capture_function',
      leadId: payload?.lead?.id || null,
    };
  } catch (error) {
    return {
      status: 'failed',
      error: error instanceof Error ? error.message : 'Unknown capture function error',
      authMode: 'capture_function',
      leadId: null,
    };
  }
};

const sendWebhook = async (leadPayload) => {
  if (!process.env.ZUOPS_SCORECARD_WEBHOOK_URL) {
    return {
      status: 'not_configured',
      error: null,
    };
  }

  try {
    const webhookResponse = await fetch(process.env.ZUOPS_SCORECARD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadPayload),
    });

    if (!webhookResponse.ok) {
      return {
        status: `failed:${webhookResponse.status}`,
        error: `Webhook returned ${webhookResponse.status}`,
      };
    }

    return {
      status: 'sent',
      error: null,
    };
  } catch (error) {
    return {
      status: 'failed',
      error: error instanceof Error ? error.message : 'Unknown webhook error',
    };
  }
};

// Forward to LAOS backend — this is now the single source of truth for scoring.
// LAOS stores the lead AND returns the calculated scores.
const forwardToLAOS = async (input) => {
  const laosUrl = getEnv('LAOS_SCORECARD_ENDPOINT', 'SCORECARD_LAOS_URL');

  if (!laosUrl) {
    return { status: 'not_configured', error: null, results: null, leadId: null };
  }

  const payload = {
    first_name: input.firstName,
    last_name: input.lastName,
    business_name: input.businessName,
    email: input.email,
    phone: input.phone,
    business_type: input.businessType,
    annual_revenue: input.annualRevenue,
    lead_response_time: input.leadResponseTime,
    after_hours_handling: input.afterHoursHandling,
    reactivation_cadence: input.reactivationCadence,
    owner_dependence: input.ownerDependence,
    documentation_level: input.documentationLevel,
    financial_cleanliness: input.financialCleanliness,
    ebitda_awareness: input.ebitdaAwareness,
    data_room_status: input.dataRoomStatus,
    exit_timeline: input.exitTimeline,
    primary_goal: input.primaryGoal,
    consent: true,
    consent_text: input.consentText || DEFAULT_CONSENT_TEXT,
  };

  try {
    const response = await fetch(laosUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      return { status: 'failed', error: `LAOS returned ${response.status}: ${text}`, results: null, leadId: null };
    }

    const data = await response.json();
    const results = data.results || null;
    const leadId = data?.lead?.id || null;

    // Map LAOS snake_case scores back to camelCase for the frontend
    const mappedResults = results ? {
      hiddenProfitScore: results.hidden_profit_score,
      speedToLeadScore: results.speed_to_lead_score,
      ownerDependencyScore: results.owner_dependency_score,
      systemsDocumentationScore: results.systems_documentation_score,
      exitReadinessScore: results.exit_readiness_score,
      overallScore: results.overall_score,
      scoreLabel: results.score_label,
      lowestScoreCategory: results.lowest_category,
      recommendedOffer: results.recommended_offer,
      topPriorityGaps: results.top_priority_gaps || [],
    } : null;

    return { status: 'sent', error: null, results: mappedResults, leadId };
  } catch (error) {
    return { status: 'failed', error: error instanceof Error ? error.message : 'Unknown LAOS forwarding error', results: null, leadId: null };
  }
};

const resolveStorageMode = ({ supabaseStatus, webhookStatus }) => {
  const supabaseStored = supabaseStatus === 'stored';
  const webhookSent = webhookStatus === 'sent';

  if (supabaseStored && webhookSent) return 'supabase_and_webhook';
  if (supabaseStored) return 'supabase_only';
  if (webhookSent) return 'webhook_only';
  return 'results_only';
};

const runScorecardSubmit = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  try {
    const input = JSON.parse(event.body || '{}');
    const missing = requiredFields.filter((field) => !String(input[field] || '').trim());

    if (missing.length) {
      return json(400, { error: `Missing required fields: ${missing.join(', ')}` });
    }

    if (!input.consent) {
      return json(400, { error: 'Consent is required before results can be unlocked.' });
    }

    const tracking = buildTracking(event, input);

    // Call LAOS first — it's the single source of truth for scoring and lead storage
    const laosResult = await forwardToLAOS(input);

    // Use LAOS scores if available, otherwise fall back to local calculation
    const results = laosResult.results || calculateResults(input);

    const leadPayload = buildLeadPayload(input, results, tracking);
    const supabaseRow = buildSupabaseRow(input, results, tracking);

    // Only push to Supabase if LAOS didn't store it (fallback mode)
    const supabasePromise = laosResult.status === 'sent'
      ? Promise.resolve({ status: 'not_needed', authMode: 'laos', leadId: null, error: null })
      : persistLeadToSupabase(supabaseRow);

    const [supabaseResult, webhookResult] = await Promise.all([
      supabasePromise,
      sendWebhook(leadPayload),
    ]);

    return json(200, {
      success: true,
      lead: input,
      results,
      bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || DEFAULT_BOOKING_URL,
      storageMode: laosResult.status === 'sent'
        ? 'laos'
        : resolveStorageMode({
            supabaseStatus: supabaseResult.status,
            webhookStatus: webhookResult.status,
          }),
      supabaseStatus: supabaseResult.status,
      supabaseAuthMode: supabaseResult.authMode,
      supabaseLeadId: supabaseResult.leadId,
      supabaseError: supabaseResult.error,
      webhookStatus: webhookResult.status,
      webhookError: webhookResult.error,
      laosStatus: laosResult.status,
      laosLeadId: laosResult.leadId || null,
      laosError: laosResult.error,
    });
  } catch (error) {
    return json(500, {
      error: error instanceof Error ? error.message : 'Unexpected scorecard submission error',
    });
  }
};

export const handler = runScorecardSubmit;

export default async (request) => {
  const url = new URL(request.url);
  const body = await request.text();
  const result = await runScorecardSubmit({
    httpMethod: request.method,
    headers: Object.fromEntries(request.headers.entries()),
    body,
    queryStringParameters: Object.fromEntries(url.searchParams.entries()),
  });

  return new Response(result.body, {
    status: result.statusCode,
    headers: result.headers,
  });
};
