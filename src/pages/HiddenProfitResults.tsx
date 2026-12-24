import { useEffect, useMemo, useState } from 'react';
import { offerName } from '../config/offers';
import { missionForRoute } from '../lib/assessmentQuestions';
import { Link, Navigate } from 'react-router-dom';
import { calculateDollarEstimates } from '../lib/scoreUtils';
import { calculateQualification } from '../lib/qualificationUtils';
import { revenueRangeToNumber } from '../lib/ebitdaUtils';
import { appendUtmToUrl } from '../lib/utmUtils';
import { trackBookingClicked, trackQualificationTierShown, trackResultsViewed } from '../lib/funnelAnalytics';
import { calculateHiddenProfitRecoveryScore, normalizeAdaptiveAnswers, type AdaptivePath } from '../lib/adaptiveScoring';
import { calculateGoalScore, type AssessmentGoal } from '../lib/goalAssessmentScoring';
import { calculateHiddenProfitEstimateV2, primaryLeverRange, missionForLever } from '../lib/hiddenProfitModelV2';

const RECOVERY_BOOKING_URL = 'https://usezu.com/c/hidden-profit-recovery-review-30-min';
const FREEDOM_BOOKING_URL = 'https://usezu.com/c/business-freedom-review-30-min';
const STORAGE_KEY = 'laos-hidden-profit-quiz';
type Lead = { firstName: string; lastName?: string; companyName: string; email: string; phone: string; website: string };
type QuizAnswers = Record<string, unknown>;
type Payload = { lead: Lead; answers: QuizAnswers; assessmentVariant?: 'a' | 'b' | 'goal'; adaptivePath?: string; goal?: AssessmentGoal; score?: number; scoreType?: string; scoreLabel?: string; reportUrl?: string | null };

function formatCurrency(value: number): string { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value || 0); }
function getPayload(): Payload | null { try { const raw = window.sessionStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) as Payload : null; } catch { return null; } }

export default function HiddenProfitResults(): React.ReactElement {
  const payload = getPayload();
  const [bookingTracked, setBookingTracked] = useState(false);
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
    // S18: the mission follows the routed offer, not the dollar model.
    const recommendedMission = missionForRoute(
      payload.recommendedPackage ?? null,
      goalResult?.recommendedMission ?? 'Review your highest-leverage next mission',
    );
    // Recovery models a profit range from live answers. Freedom does not: no
    // dollar estimate and no leak label on a transferability result.
    const profitEstimate = scoreType === 'Hidden Profit Recovery Score' ? calculateHiddenProfitEstimateV2(canonical) : null;
    const headline = profitEstimate ? primaryLeverRange(profitEstimate) : null;
    const topLeak = headline ? { id: profitEstimate!.primaryLeverId ?? '', title: headline.title, annualLow: headline.low, annualHigh: headline.high } : null;
    const qualification = calculateQualification(canonical, calculateDollarEstimates(canonical));
    const missionFromEvidence = profitEstimate ? missionForLever(profitEstimate, recommendedMission) : recommendedMission;
    return { primaryScore, scoreType, scoreLabel, recommendedMission: missionFromEvidence, profitEstimate, topLeak, qualification, defaultRevenue: revenueRangeToNumber(String(answers.revenueRange || answers.annualRevenue || '')) };
  }, [payload]);

  useEffect(() => {
    if (!results) return;
    trackResultsViewed({ scoreType: results.scoreType, primaryScore: results.primaryScore, hiddenProfitLow: results.profitEstimate?.annualLow ?? 0, hiddenProfitHigh: results.profitEstimate?.annualHigh ?? 0, primaryLeak: results.topLeak?.id, qualificationTier: results.qualification.tier });
    trackQualificationTierShown(results.qualification.tier, results.qualification.reasons);
  }, [results]);

  if (!payload || !results || !payload.answers?.industry) return <Navigate to="/hidden-profit/quiz" replace />;
  const { lead } = payload;
  const reportUrl = typeof payload.reportUrl === 'string' && payload.reportUrl.startsWith('https://') ? payload.reportUrl : null;
  const isBusinessFreedom = results.scoreType === 'Business Freedom Score';
  const bookingLabel = isBusinessFreedom ? 'Book Your Business Freedom Review' : 'Book Your Hidden Profit Recovery Review';
  const resultDescription = isBusinessFreedom
    ? 'Your answers indicate how strongly the business is positioned for owner independence, documented operations, financial visibility, and future transferability. This is a directional diagnostic, not a business valuation or sale-price prediction.'
    : results.profitEstimate?.modeled
      ? <>Your answers model <strong className="text-ink">{formatCurrency(results.profitEstimate.annualLow)}–{formatCurrency(results.profitEstimate.annualHigh)}</strong> a year of recoverable gross profit{results.topLeak ? <>, with the largest single piece in <strong className="text-ink">{results.topLeak.title.toLowerCase()}</strong></> : null}. This is an estimate, not verified revenue or a guarantee.</>
      : <>Your answers did not include everything the model needs for a dollar range, so we build that range with you on the review call rather than guessing at it here.</>;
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
  });
  const bookingHref = appendUtmToUrl(`${bookingBaseUrl}?${bookingParams.toString()}`);
  const handleBookingClick = () => { if (!bookingTracked) { trackBookingClicked('results_main', results.qualification.tier); setBookingTracked(true); } };

  return <div className="min-h-[80vh] bg-page text-ink"><div className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 lg:px-8"><div className="mb-8 flex items-center justify-between"><Link to="/hidden-profit" className="text-sm font-semibold tracking-[0.2em] text-ink-soft uppercase">Lillian Management</Link><Link to="/hidden-profit/privacy" className="text-sm text-ink-soft">Privacy</Link></div><section className="rounded-2xl border border-line bg-surface p-6 text-center shadow-lg sm:p-10"><p className="mb-3 text-xs font-semibold  text-accent">Your result</p><h1 className="text-3xl font-bold text-ink sm:text-4xl">Your {results.scoreType}</h1><div className="mx-auto mt-8 flex h-32 w-32 items-center justify-center rounded-full border-8 border-accent/30 bg-page"><span className="text-4xl font-bold text-accent">{results.primaryScore ?? 'N/A'}</span></div><p className="mt-4 text-lg font-semibold text-warn">{results.scoreLabel}</p><p className="mt-5 text-ink-soft">{resultDescription}</p><div className="mt-6 rounded-xl border border-line bg-raise p-5 text-left"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Your highest-leverage next move</p><p className="mt-2 text-lg font-semibold text-ink">{results.recommendedMission}</p></div>{payload.pd2?.scores ? (() => {
  const cats: [string, string][] = [['Getting found', 'acquisition'], ['Getting booked', 'conversion'], ['Customer value', 'monetization']];
  return (
    <div className="mt-4 rounded-xl border border-line bg-raise p-5 text-left">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Where your profit is stuck</p>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {cats.map(([label, key]) => {
          const cat = payload.pd2?.scores?.[key];
          return (
            <div key={key} className="rounded-lg border border-line bg-page p-3 text-center">
              <div className="text-[0.65rem] font-semibold uppercase tracking-wider text-ink-faint">{label}</div>
              <div className="mt-1 text-2xl font-bold text-ink">{cat?.score ?? '—'}</div>
              <div className="text-[0.65rem] text-ink-soft">{(cat?.band ?? 'insufficient data').replace(/-/g, ' ')}</div>
            </div>
          );
        })}
      </div>
      {payload.recommendedPackage ? (
        <p className="mt-3 text-sm text-ink-soft">Package that fits these numbers: <strong className="text-ink">{offerName(payload.recommendedPackage)}</strong>. Confirmed together on the review call before anything is proposed.</p>
      ) : null}
    </div>
  );
})() : null}{reportUrl ? <div className="mt-8 rounded-xl border border-line bg-page p-5 text-left"><h2 className="text-lg font-semibold text-ink">Your written report is ready</h2><p className="mt-2 text-sm leading-6 text-ink-soft">A private link to the full document: your score, the modeled range, how the number is built, and the inputs you gave us. Forward it to anyone who helps you decide.</p><a href={reportUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink">Open your written report</a></div> : <div className="mt-8 rounded-xl border border-line bg-page p-5 text-left"><h2 className="text-lg font-semibold text-ink">Your full report is ready</h2><p className="mt-2 text-sm leading-6 text-ink-soft">Book your private review to walk through the evidence, assumptions, and recommended first mission.</p></div>}<a href={bookingHref} target="_blank" rel="noreferrer" onClick={handleBookingClick} className="mt-8 inline-flex rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-ink">{bookingLabel}</a><p className="mt-4 text-xs text-ink-faint">Your detailed report is reviewed privately during the appointment.</p></section></div></div>;
}
