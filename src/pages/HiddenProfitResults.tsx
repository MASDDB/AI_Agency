import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, RefreshCw, Phone, Target, AlertCircle } from 'lucide-react';
import {
  calculateAiReadinessScore,
  calculateExitReadinessScore,
  calculateHiddenProfitEstimate,
  calculateDollarEstimates,
  getPrimaryLeak,
  getTopMissions,
  getScoreStatus,
  getExitScoreStatus,
} from '../lib/scoreUtils';
import type {
  RecommendedMission,
  ScoreStatus,
} from '../lib/scoreUtils';
import { calculateQualification } from '../lib/qualificationUtils';
import { revenueRangeToNumber } from '../lib/ebitdaUtils';
import { EbitdaCalculator } from '../components/hiddenprofit/EbitdaCalculator';

import { ObjectionFAQSection } from '../components/hiddenprofit/ObjectionFAQSection';
import {
  trackResultsViewed,
  trackBookingClicked,
  trackQualificationTierShown,
  trackMissionSelected,
} from '../lib/funnelAnalytics';
import { appendUtmToUrl } from '../lib/utmUtils';
import { calculateFixedHiddenProfitRecoveryScore, calculateHiddenProfitRecoveryScore, normalizeAdaptiveAnswers, type AdaptivePath } from '../lib/adaptiveScoring';
import { calculateEditableHiddenProfitEstimate, getEditableAssumptionDefaults } from '../lib/editableHiddenProfitModel';
import type { HiddenProfitAssumptions } from '../lib/scoreUtils';

const BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';
const STORAGE_KEY = 'laos-hidden-profit-quiz';

interface LeadCapture {
  firstName: string;
  companyName: string;
  email: string;
  phone: string;
  website: string;
}

interface QuizAnswers {
  industry: string;
  revenueRange: string;
  fieldTechsCount: string;
  yearsInBusiness: string;
  avgLeadsPerMonth: string;
  phoneAnswering: string;
  missedCallsPercent: string;
  leadTracking: string;
  estimateFollowUp: string;
  pastCustomerOutreach: string;
  pastCustomerCount: string;
  toolsUsed: string[];
  dashboardAccess: string;
  documentOrganization: string;
  exitTimeline: string;
  businessValueClarity: string;
  mostImportant: string;
  [key: string]: unknown;
}

interface QuizPayload {
  lead: LeadCapture;
  answers: QuizAnswers;
  assessmentVariant?: 'a' | 'b';
  adaptivePath?: string;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function getStoredPayload(): QuizPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as QuizPayload;
  } catch {
    return null;
  }
}

export default function HiddenProfitResults() {
  const payload = getStoredPayload();
  const [bookingTracked, setBookingTracked] = useState(false);
  const [assumptionOverrides, setAssumptionOverrides] = useState<HiddenProfitAssumptions | null>(null);

  const assumptions = useMemo(() => {
    if (!payload || !['a', 'b'].includes(payload.assessmentVariant ?? '')) return null;
    const answers = payload.answers as unknown as Record<string, string>;
    return assumptionOverrides ?? getEditableAssumptionDefaults(normalizeAdaptiveAnswers(answers));
  }, [payload, assumptionOverrides]);

  // Calculate all scores and estimates using the existing scoreUtils
  const results = useMemo(() => {
    if (!payload) return null;
    const answers = payload.answers;

    const scoreAnswers = answers as unknown as Record<string, string>;
    const isVariantB = payload.assessmentVariant === 'b';
    const isVariantA = payload.assessmentVariant === 'a';
    const canonicalAnswers = isVariantB ? normalizeAdaptiveAnswers(scoreAnswers) : scoreAnswers;
    const recovery = isVariantB ? calculateHiddenProfitRecoveryScore(scoreAnswers, (payload.adaptivePath as AdaptivePath | undefined) ?? null) : isVariantA ? calculateFixedHiddenProfitRecoveryScore(canonicalAnswers) : null;
    const aiReadiness = isVariantB || isVariantA ? null : calculateAiReadinessScore(canonicalAnswers);
    const exitReadinessFields = ['yearsInBusiness', 'revenueRange', 'dashboardAccess', 'documentOrganization', 'businessValueClarity', 'exitTimeline'];
    const exitReadinessAvailable = payload.assessmentVariant !== 'b' || exitReadinessFields.every((field) => Boolean(scoreAnswers[field]));
    const exitReadiness = exitReadinessAvailable ? calculateExitReadinessScore(canonicalAnswers) : null;
    const missions = getTopMissions(canonicalAnswers);
    const profitEstimate = (isVariantB || isVariantA) && assumptions ? calculateEditableHiddenProfitEstimate(assumptions) : calculateHiddenProfitEstimate(canonicalAnswers);
    const topLeak = getPrimaryLeak(canonicalAnswers);
    const dollarEstimates = calculateDollarEstimates(canonicalAnswers);
    const qualification = calculateQualification(canonicalAnswers, dollarEstimates);
    const defaultRevenue = revenueRangeToNumber(answers.revenueRange);

    return { aiReadiness, recovery, exitReadiness, exitReadinessAvailable, missions, profitEstimate, topLeak, dollarEstimates, qualification, defaultRevenue };
  }, [payload, assumptions]);

  // Track results viewed
  useEffect(() => {
    if (!results) return;
    trackResultsViewed({
      aiReadiness: results.aiReadiness,
      recoveryScore: results.recovery?.score,
      exitReadiness: results.exitReadiness,
      hiddenProfitLow: results.profitEstimate.annualLow,
      hiddenProfitHigh: results.profitEstimate.annualHigh,
      primaryLeak: results.topLeak.id,
      qualificationTier: results.qualification.tier,
    });
    trackQualificationTierShown(results.qualification.tier, results.qualification.reasons);
  }, [results]);

  // Redirect if no data
  if (!payload || !results || !payload.answers.industry) {
    return <Navigate to="/hidden-profit/quiz" replace />;
  }

  const { lead } = payload;
  const { aiReadiness, recovery, exitReadiness, exitReadinessAvailable, missions, profitEstimate, topLeak, qualification, defaultRevenue } = results;

  const buildBookingUrl = (): string => {
    const params = new URLSearchParams();
    if (lead.firstName) params.set('name', lead.firstName);
    if (lead.companyName) params.set('company', lead.companyName);
    if (lead.email) params.set('email', lead.email);
    if (lead.website) params.set('website', lead.website);
    if (topLeak?.id) params.set('primary_leak', topLeak.id);
    if (profitEstimate?.annualLow) params.set('profit_low', String(profitEstimate.annualLow));
    if (profitEstimate?.annualHigh) params.set('profit_high', String(profitEstimate.annualHigh));
    params.set('tier', qualification.tier);
    const base = `${BOOKING_URL}?${params.toString()}`;
    return appendUtmToUrl(base);
  };

  const bookingHref = buildBookingUrl();

  const handleBookingClick = () => {
    if (!bookingTracked) {
      trackBookingClicked('results_main', qualification.tier);
      setBookingTracked(true);
    }
  };

  const handleMissionClick = (missionId: string) => {
    trackMissionSelected(missionId);
  };

  const aiStatus = aiReadiness === null ? { label: 'Not scored in this path', color: 'yellow' as const } : getScoreStatus(aiReadiness);
  const exitStatus = exitReadinessAvailable ? getExitScoreStatus(exitReadiness ?? 0) : { label: 'Not scored yet', color: 'yellow' as const };

  return (
    <div className="min-h-[80vh] bg-[#03070a] text-[#ebf4f8]">
      <div className="mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <Link to="/hidden-profit" className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#a5c2cf] uppercase">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#032636] bg-[#08131a]">
              <img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-6 w-6 object-contain" />
            </span>
            Lillian Management
          </Link>
          <Link to="/hidden-profit/privacy" className="text-sm text-[#a5c2cf] transition hover:text-[#69d4ff]">Privacy</Link>
        </div>

        {/* ── Results Summary Banner ── */}
        <section className="mb-8">
          <div className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 shadow-lg sm:p-8">
            <div className="mb-3 inline-flex rounded-full bg-[#022e41] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#69d4ff]">
              Your Hidden Profit Assessment Results
            </div>
            <h1 className="mb-3 text-3xl font-bold text-white sm:text-4xl">
              {lead.firstName ? `${lead.firstName}, ` : ''}You&apos;re Likely Sitting on{' '}
              <span className="text-[#69d4ff]">{formatCurrency(profitEstimate.annualLow)}–{formatCurrency(profitEstimate.annualHigh)}</span>{' '}
              in Recoverable Revenue
            </h1>
            <p className="text-base text-[#a5c2cf]">
              Based on your answers, there is likely this much in annual profit recovery opportunity hiding inside the
              business today. Here&apos;s where it&apos;s leaking and how to fix it.
            </p>
            <p className="mt-2 text-xs text-[#7a9caa]">{profitEstimate.confidenceLabel}</p>
          </div>
        </section>

        {/* ── Primary Leak + First Mission + Booking CTA ── */}
        <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-layout">
          <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-[#ff9db8]" />
              <div className="text-sm font-semibold uppercase tracking-wide text-[#5c8896]">Your Biggest Leak</div>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white">{topLeak?.title}</h2>
            <p className="mt-2 text-[#a5c2cf]">{topLeak?.detail}</p>
            <div className="mt-4 text-3xl font-bold text-[#69d4ff]">
              {formatCurrency(topLeak?.annualLow ?? 0)}–{formatCurrency(topLeak?.annualHigh ?? 0)}
            </div>
            <p className="mt-1 text-sm text-[#5c8896]">Estimated annual impact if left unaddressed.</p>
          </div>

          <div className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 shadow-sm">
            <div className="text-sm font-semibold uppercase tracking-wide text-[#69d4ff]">Recommended First Mission</div>
            <h2 className="mt-2 text-xl font-bold text-white">{missions[0]?.label}</h2>
            <p className="mt-2 text-sm text-[#a5c2cf]">{missions[0]?.why}</p>
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              onClick={handleBookingClick}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#69d4ff] px-4 py-3 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff]"
            >
              Book Your Free Strategy Call <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-2 text-xs text-[#79cdee]">30 minutes. We&apos;ll walk through the numbers and map the first sprint.</p>
          </div>
        </section>


        {/* ── Profit Breakdown ── */}
        <section className="mb-8">
          <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm sm:p-8">
            <h2 className="mb-4 text-2xl font-bold text-white">Where the Profit Is Hiding</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {(profitEstimate?.breakdown || []).map((item) => (
                <div key={item.id} className="rounded-xl border border-[#16303b] bg-[#040b10] p-4">
                  <div className="text-sm font-semibold uppercase tracking-wide text-[#5c8896]">{item.title}</div>
                  <div className="mt-2 text-2xl font-bold text-white">
                    {formatCurrency(item.amountLow)}–{formatCurrency(item.amountHigh)}
                  </div>
                  <p className="mt-2 text-sm text-[#7a9caa]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Score Cards ── */}
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Your Scores</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {recovery ? <ScoreCard title="Hidden Profit Recovery Score" score={recovery.score} status={{ label: recovery.label, color: recovery.score >= 50 ? 'yellow' : 'green' }} /> : <ScoreCard title="AI Readiness Score" score={aiReadiness} status={aiStatus} />}
            <ScoreCard title="Exit Readiness Score" score={exitReadiness} status={exitStatus} unavailable={!exitReadinessAvailable} />
          </div>
          {assumptions && (
            <div className="mt-6 rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-white">Adjust the assumptions</h2>
              <p className="mt-2 text-sm leading-6 text-[#a5c2cf]">These are starting assumptions, not measurements. Change them to produce a more useful modeled range for your business. The result is still directional and not a guarantee of recovered revenue.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AssumptionInput label="Annual revenue" value={assumptions.annualRevenue} prefix="$" step="1000" onChange={(value) => setAssumptionOverrides({ ...assumptions, annualRevenue: value })} />
                <AssumptionInput label="Average job value" value={assumptions.averageTicket} prefix="$" step="50" onChange={(value) => setAssumptionOverrides({ ...assumptions, averageTicket: value })} />
                <AssumptionInput label="New customers per month" value={assumptions.avgLeadsPerMonth} step="1" onChange={(value) => setAssumptionOverrides({ ...assumptions, avgLeadsPerMonth: value })} />
                <AssumptionInput label="Missed-call rate" value={formatAssumptionNumber(assumptions.missedCallRate * 100)} suffix="%" step="1" min="0" max="100" onChange={(value) => setAssumptionOverrides({ ...assumptions, missedCallRate: value / 100 })} />
                <AssumptionInput label="Estimate recovery rate" value={formatAssumptionNumber(assumptions.followUpRecoveryRate * 100)} suffix="%" step="1" min="0" max="100" onChange={(value) => setAssumptionOverrides({ ...assumptions, followUpRecoveryRate: value / 100 })} />
                <AssumptionInput label="Past customers" value={assumptions.pastCustomerCount} step="1" onChange={(value) => setAssumptionOverrides({ ...assumptions, pastCustomerCount: value })} />
                <AssumptionInput label="Reactivation rate" value={formatAssumptionNumber(assumptions.reactivationRate * 100)} suffix="%" step="0.1" min="0" max="100" onChange={(value) => setAssumptionOverrides({ ...assumptions, reactivationRate: value / 100 })} />
              </div>
            </div>
          )}
        </section>

        {/* ── Recommended Missions ── */}
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Top Recommended Missions</h2>
          <div className="space-y-4">
            {missions.map((mission, index) => (
              <MissionRow key={mission.id} mission={mission} rank={index + 1} onSelect={handleMissionClick} />
            ))}
          </div>
        </section>

        {/* ── EBITDA Calculator ── */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-white">Your Enterprise Value Calculator</h2>
            <p className="mt-1 text-sm text-[#a5c2cf]">
              See what your business is worth today vs. what it could be worth after fixing these leaks.
            </p>
          </div>
          <EbitdaCalculator defaultRevenue={defaultRevenue} />
        </section>

        {/* ── FAQ / Objection Handling ── */}
        <ObjectionFAQSection />

        {/* ── Final CTA ── */}
        <section className="rounded-2xl border border-[#0f4f6b] bg-gradient-to-r from-[#022736] via-[#05384b] to-[#012733] p-6 text-center sm:p-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to Stop the Leaks?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#a5c2cf] md:text-base">
            Book a free 30-minute strategy call. We&apos;ll walk through your results and map the first sprint — no pressure, no pitch deck.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              onClick={handleBookingClick}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#03131b] transition hover:bg-[#bfe8ff]"
            >
              <Phone className="h-4 w-4" /> Book Your Free Strategy Call
            </a>
            <Link
              to="/hidden-profit/quiz"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#21424f] px-8 py-3.5 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white"
            >
              <RefreshCw className="h-4 w-4" /> Retake Assessment
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Helper Components
// ─────────────────────────────────────────────────────────────────────────────

function ScoreCard({ title, score, status, unavailable = false }: { title: string; score: number | null; status: ScoreStatus; unavailable?: boolean }) {
  const colorClasses: Record<string, string> = {
    green: 'bg-[#0a2a1a] text-[#4ade80] border-[#14471f]',
    yellow: 'bg-[#2a2510] text-[#fbbf24] border-[#4a3f12]',
    red: 'bg-[#2a1010] text-[#f87171] border-[#4a1818]',
  };
  return (
    <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>
      <div className="mb-4 flex items-end gap-4">
        <div className="text-3xl font-bold text-white">{unavailable ? 'Not scored yet' : score}</div>
        {!unavailable && <div className="pb-1 text-2xl text-[#5c8896]">/100</div>}
      </div>
      {/* Progress bar */}
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-[#0c1b24]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${unavailable ? 0 : score ?? 0}%`,
            backgroundColor: status.color === 'green' ? '#4ade80' : status.color === 'yellow' ? '#fbbf24' : '#f87171',
          }}
        />
      </div>
      <div className={`inline-block rounded-lg border px-4 py-2 text-sm font-medium ${colorClasses[status.color]}`}>
        {status.label}
      </div>
    </div>
  );
}

function formatAssumptionNumber(value: number): number {
  return Number(value.toFixed(1));
}

function AssumptionInput({ label, value, prefix, suffix, step, min, max, onChange }: { label: string; value: number; prefix?: string; suffix?: string; step: string; min?: string; max?: string; onChange: (value: number) => void }) {
  return (
    <label className="block text-sm text-[#a5c2cf]">
      <span className="mb-2 block">{label}</span>
      <span className="flex items-center rounded-xl border border-[#21424f] bg-[#040b10] px-3 focus-within:border-[#69d4ff]">
        {prefix && <span className="text-[#7a9caa]">{prefix}</span>}
        <input className="min-w-0 flex-1 bg-transparent px-2 py-3 text-white outline-none" type="number" value={Number.isFinite(value) ? value : 0} step={step} min={min} max={max} onChange={(event) => onChange(Number(event.target.value) || 0)} />
        {suffix && <span className="text-[#7a9caa]">{suffix}</span>}
      </span>
    </label>
  );
}

function MissionRow({ mission, rank, onSelect }: { mission: RecommendedMission; rank: number; onSelect: (id: string) => void }) {
  return (
    <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#69d4ff] font-bold text-[#03131b]">
          {rank}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-bold text-white">{mission.label}</h3>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#69d4ff]">{mission.score}</div>
              <div className="text-xs text-[#5c8896]">Mission Score</div>
            </div>
          </div>
          <p className="mb-3 text-sm text-[#a5c2cf]">{mission.description}</p>
          <div className="rounded-lg border border-[#0f4f6b] bg-[#032636] p-4">
            <p className="text-sm font-medium text-[#d2ecf6]">
              <span className="font-bold">Why this mission:</span> {mission.why}
            </p>
          </div>
          <button
            onClick={() => onSelect(mission.id)}
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#69d4ff] transition hover:text-[#bfe8ff]"
          >
            <Target className="h-3 w-3" /> Select this mission
          </button>
        </div>
      </div>
    </div>
  );
}