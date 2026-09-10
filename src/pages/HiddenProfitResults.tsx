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

const BOOKING_URL = 'https://app.votel.ai/book/hidden-profit-review';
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
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/hidden-profit" className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#a5c2cf] uppercase">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#032636] bg-[#08131a]">
              <img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-6 w-6 object-contain" />
            </span>
            Lillian Management
          </Link>
          <Link to="/hidden-profit/privacy" className="text-sm text-[#a5c2cf] transition hover:text-[#69d4ff]">Privacy</Link>
        </div>
        <section className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 text-center shadow-lg sm:p-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Preliminary result</p>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Your Hidden Profit Recovery Score</h1>
          <div className="mx-auto mt-8 flex h-32 w-32 items-center justify-center rounded-full border-8 border-[#69d4ff]/30 bg-[#050f15]"><span className="text-4xl font-bold text-[#69d4ff]">{recovery?.score ?? '—'}</span></div>
          <p className="mt-4 text-lg font-semibold text-[#fbbf24]">{recovery?.label}</p>
          <p className="mt-5 text-[#a5c2cf]">Your answers indicate a modeled annual hidden-profit opportunity of <strong className="text-white">{formatCurrency(profitEstimate.annualLow)}–{formatCurrency(profitEstimate.annualHigh)}</strong>. This is an estimate, not verified revenue or a guarantee.</p>
          <div className="mt-8 rounded-xl border border-[#21424f] bg-[#050f15] p-5 text-left"><h2 className="text-lg font-semibold text-white">Your full report is ready</h2><p className="mt-2 text-sm leading-6 text-[#a5c2cf]">Check your email for instructions and the link to book your private Hidden Profit Review. We’ll walk through the full findings, assumptions, and recommended first mission together.</p></div>
          <a href={bookingHref} target="_blank" rel="noreferrer" onClick={handleBookingClick} className="mt-8 inline-flex items-center justify-center rounded-full bg-[#69d4ff] px-7 py-3.5 text-sm font-bold text-[#03131b] transition hover:bg-[#bfe8ff]">Book Your Hidden Profit Review</a>
          <p className="mt-4 text-xs text-[#7a9caa]">Your detailed report is reviewed privately during the appointment.</p>
        </section>
      </div>
    </div>
  );
}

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