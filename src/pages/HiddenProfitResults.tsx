import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { calculateDollarEstimates, getPrimaryLeak } from '../lib/scoreUtils';
import { calculateQualification } from '../lib/qualificationUtils';
import { revenueRangeToNumber } from '../lib/ebitdaUtils';
import { appendUtmToUrl } from '../lib/utmUtils';
import { trackBookingClicked, trackQualificationTierShown, trackResultsViewed } from '../lib/funnelAnalytics';
import { calculateHiddenProfitRecoveryScore, normalizeAdaptiveAnswers, type AdaptivePath } from '../lib/adaptiveScoring';
import { calculateGoalScore, type AssessmentGoal } from '../lib/goalAssessmentScoring';
import { calculateEditableHiddenProfitEstimate, getEditableAssumptionDefaults } from '../lib/editableHiddenProfitModel';
import type { HiddenProfitAssumptions } from '../lib/scoreUtils';

const RECOVERY_BOOKING_URL = 'https://app.votel.ai/book/hidden-profit-recovery-review';
const FREEDOM_BOOKING_URL = 'https://app.votel.ai/book/business-freedom-review';
const STORAGE_KEY = 'laos-hidden-profit-quiz';
type Lead = { firstName: string; lastName?: string; companyName: string; email: string; phone: string; website: string };
type QuizAnswers = Record<string, unknown>;
type Payload = { lead: Lead; answers: QuizAnswers; assessmentVariant?: 'a' | 'b' | 'goal'; adaptivePath?: string; goal?: AssessmentGoal; score?: number; scoreType?: string; scoreLabel?: string };

function formatCurrency(value: number): string { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value || 0); }
function getPayload(): Payload | null { try { const raw = window.sessionStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) as Payload : null; } catch { return null; } }

export default function HiddenProfitResults(): React.ReactElement {
  const payload = getPayload();
  const [bookingTracked, setBookingTracked] = useState(false);
  const [assumptionOverrides] = useState<HiddenProfitAssumptions | null>(null);
  const results = useMemo(() => {
    if (!payload) return null;
    const answers = payload.answers || {};
    const isLegacyAdaptive = payload.assessmentVariant === 'b';
    const canonical = isLegacyAdaptive ? normalizeAdaptiveAnswers(answers as Record<string, string>) : answers as Record<string, string>;
    const goal = payload.goal;
    const goalResult = goal ? calculateGoalScore(canonical, goal) : null;
    const legacyRecovery = !goal && isLegacyAdaptive ? calculateHiddenProfitRecoveryScore(canonical, (payload.adaptivePath as AdaptivePath | undefined) ?? null) : null;
    const primaryScore = goalResult?.score ?? payload.score ?? legacyRecovery?.score ?? null;
    const scoreType = goalResult?.scoreType ?? payload.scoreType ?? (legacyRecovery ? 'Hidden Profit Recovery Score' : 'Hidden Profit Recovery Score');
    const scoreLabel = goalResult?.label ?? payload.scoreLabel ?? legacyRecovery?.label ?? 'Preliminary signal';
    const recommendedMission = goalResult?.recommendedMission ?? 'Review your highest-leverage next mission';
    const assumptions = assumptionOverrides ?? getEditableAssumptionDefaults(canonical);
    const profitEstimate = calculateEditableHiddenProfitEstimate(assumptions);
    const topLeak = getPrimaryLeak(canonical);
    const qualification = calculateQualification(canonical, calculateDollarEstimates(canonical));
    return { primaryScore, scoreType, scoreLabel, recommendedMission, profitEstimate, topLeak, qualification, defaultRevenue: revenueRangeToNumber(String(answers.revenueRange || answers.annualRevenue || '')) };
  }, [payload, assumptionOverrides]);

  useEffect(() => {
    if (!results) return;
    trackResultsViewed({ scoreType: results.scoreType, primaryScore: results.primaryScore, hiddenProfitLow: results.profitEstimate.annualLow, hiddenProfitHigh: results.profitEstimate.annualHigh, primaryLeak: results.topLeak.id, qualificationTier: results.qualification.tier });
    trackQualificationTierShown(results.qualification.tier, results.qualification.reasons);
  }, [results]);

  if (!payload || !results || !payload.answers?.industry) return <Navigate to="/hidden-profit/quiz" replace />;
  const { lead } = payload;
  const isBusinessFreedom = results.scoreType === 'Business Freedom Score';
  const bookingLabel = isBusinessFreedom ? 'Book Your Business Freedom Review' : 'Book Your Hidden Profit Recovery Review';
  const resultDescription = isBusinessFreedom
    ? 'Your answers indicate how strongly the business is positioned for owner independence, documented operations, financial visibility, and future transferability. This is a directional diagnostic, not a business valuation or sale-price prediction.'
    : <>Your answers indicate a modeled annual hidden-profit opportunity of <strong className="text-white">{formatCurrency(results.profitEstimate.annualLow)}–{formatCurrency(results.profitEstimate.annualHigh)}</strong>. This is an estimate, not verified revenue or a guarantee.</>;
  const bookingBaseUrl = isBusinessFreedom ? FREEDOM_BOOKING_URL : RECOVERY_BOOKING_URL;
  const bookingParams = new URLSearchParams({
    name: `${lead.firstName || ''} ${lead.lastName || ''}`.trim(),
    company: lead.companyName || '',
    email: lead.email || '',
    phone: lead.phone || '',
    website: lead.website || '',
    goal: payload.goal || '',
    score: String(results.primaryScore ?? ''),
    score_type: results.scoreType,
    score_label: results.scoreLabel,
    ...(results.topLeak?.id ? { primary_leak: results.topLeak.id } : {}),
    tier: results.qualification.tier,
  });
  const bookingHref = appendUtmToUrl(`${bookingBaseUrl}?${bookingParams.toString()}`);
  const handleBookingClick = () => { if (!bookingTracked) { trackBookingClicked('results_main', results.qualification.tier); setBookingTracked(true); } };

  return <div className="min-h-[80vh] bg-[#03070a] text-[#ebf4f8]"><div className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 lg:px-8"><div className="mb-8 flex items-center justify-between"><Link to="/hidden-profit" className="text-sm font-semibold tracking-[0.2em] text-[#a5c2cf] uppercase">Lillian Management</Link><Link to="/hidden-profit/privacy" className="text-sm text-[#a5c2cf]">Privacy</Link></div><section className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 text-center shadow-lg sm:p-10"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Preliminary result</p><h1 className="text-3xl font-bold text-white sm:text-4xl">Your {results.scoreType}</h1><div className="mx-auto mt-8 flex h-32 w-32 items-center justify-center rounded-full border-8 border-[#69d4ff]/30 bg-[#050f15]"><span className="text-4xl font-bold text-[#69d4ff]">{results.primaryScore ?? '—'}</span></div><p className="mt-4 text-lg font-semibold text-[#fbbf24]">{results.scoreLabel}</p><p className="mt-5 text-[#a5c2cf]">{resultDescription}</p><div className="mt-6 rounded-xl border border-[#0f4f6b] bg-[#03202d] p-5 text-left"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#69d4ff]">Your highest-leverage next move</p><p className="mt-2 text-lg font-semibold text-white">{results.recommendedMission}</p></div><div className="mt-8 rounded-xl border border-[#21424f] bg-[#050f15] p-5 text-left"><h2 className="text-lg font-semibold text-white">Your full report is ready</h2><p className="mt-2 text-sm leading-6 text-[#a5c2cf]">Book your private review to walk through the evidence, assumptions, and recommended first mission.</p></div><a href={bookingHref} target="_blank" rel="noreferrer" onClick={handleBookingClick} className="mt-8 inline-flex rounded-full bg-[#69d4ff] px-7 py-3.5 text-sm font-bold text-[#03131b]">{bookingLabel}</a><p className="mt-4 text-xs text-[#7a9caa]">Your detailed report is reviewed privately during the appointment.</p></section></div></div>;
}
