import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { appendUtmToUrl } from '../lib/utmUtils';
import { calculateGoalScore, type AssessmentGoal } from '../lib/goalAssessmentScoring';
import { calculateHiddenProfitEstimateV2, primaryLeverRange } from '../lib/hiddenProfitModelV2';

const RECOVERY_BOOKING_URL = 'https://usezu.com/c/hidden-profit-recovery-review-30-min';
const FREEDOM_BOOKING_URL = 'https://usezu.com/c/business-freedom-review-30-min';

const PACKAGE_NAMES: Record<string, string> = {
  magnet: 'Local Market Magnet',
  insurance: 'Opportunity Insurance',
  engine: 'Hidden Revenue Engine',
  dominator: 'Local Market Dominator',
};
const REPORT_CATEGORY_LABELS: Record<string, string> = {
  acquisition: 'getting found',
  conversion: 'getting booked',
  monetization: 'customer value',
};
const PACKAGE_MISSIONS: Record<string, string> = {
  magnet: 'Local visibility and reputation',
  insurance: 'Missed calls, follow-up and booking',
  engine: 'Past-customer reactivation',
  dominator: 'Conversion first, then reactivation',
};

type Lead = { firstName?: string; lastName?: string; companyName?: string; email?: string; phone?: string; website?: string };
type Report = {
  lead: Lead;
  answers: Record<string, string>;
  assessmentVariant?: string;
  adaptivePath?: string;
  goal: AssessmentGoal;
  scoreType: string;
  score: number | null;
  recommendedMission?: string;
  primaryOpportunity?: string;
  submittedAt: string | null;
  pd2?: {
    scores?: Record<string, { score: number | null; band: string }>;
    overall?: number | null;
    primaryWeakness?: string | null;
    scoringVersion?: string;
  } | null;
  recommendedPackage?: string | null;
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value || 0);
}

function formatDate(value: string | null): string {
  if (!value) return 'Not recorded';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Not recorded'
    : date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function CheckupReport(): React.ReactElement {
  const { token } = useParams<{ token: string }>();
  const [report, setReport] = useState<Report | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading');
  useEffect(() => {
    let cancelled = false;
    if (!token) {
      setState('missing');
      return undefined;
    }
    fetch(`/.netlify/functions/report-read?token=${encodeURIComponent(token)}`)
      .then(async (response) => {
        if (response.status === 404 || response.status === 400) {
          if (!cancelled) setState('missing');
          return null;
        }
        if (!response.ok) throw new Error(`report_status_${response.status}`);
        return response.json();
      })
      .then((body) => {
        if (cancelled || !body) return;
        if (!body.report) {
          setState('missing');
          return;
        }
        setReport(body.report as Report);
        setState('ready');
      })
      .catch(() => {
        if (!cancelled) setState('error');
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const results = useMemo(() => {
    if (!report) return null;
    const answers = (report.answers || {}) as Record<string, string>;
    const goalResult = calculateGoalScore(answers, report.goal);
    const estimate = calculateHiddenProfitEstimateV2(answers);
    const primary = primaryLeverRange(estimate);
    const topLeak = primary
      ? { id: estimate.primaryLeverId ?? '', title: primary.title, annualLow: primary.low, annualHigh: primary.high }
      : null;
    // The archived score is authoritative: it is the number the owner actually saw. Recomputing
    // only fills the gap when the record predates scores, so a later model change cannot make the
    // shared report contradict the screen they were shown.
    const archivedScore = typeof report.score === 'number' ? report.score : null;
    const recomputed = goalResult?.score ?? null;
    return {
      primaryScore: archivedScore ?? recomputed,
      scoreType: report.scoreType || goalResult?.scoreType || 'Hidden Profit Recovery Score',
      scoreLabel: archivedScore !== null && recomputed !== null && archivedScore !== recomputed
        ? 'Preliminary signal'
        : (goalResult?.label ?? 'Preliminary signal'),
      recommendedMission: (report.recommendedPackage ? PACKAGE_MISSIONS[report.recommendedPackage] : null) || goalResult?.recommendedMission || report.recommendedMission || 'Review your highest-leverage next mission',
      estimate,
      inputsUsed: estimate.inputsUsed,
      topLeak,
    };
  }, [report]);

  if (state === 'loading') {
    return (
      <div className="min-h-[60vh] bg-page px-4 py-20 text-center text-ink-soft">
        <p className="text-sm">Loading your report…</p>
      </div>
    );
  }

  if (state === 'missing' || !report || !results) {
    return (
      <div className="min-h-[60vh] bg-page px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">This report link is not valid</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-soft">
          Report links are private and tied to one completed Hidden Profit Check-Up. If the link came from
          an email, open it again from that message, or reply and we will resend it.
        </p>
        <Link to="/hidden-profit" className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink">
          Start a Hidden Profit Check-Up
        </Link>
      </div>
    );
  }

  const lead = report.lead || {};
  const isBusinessFreedom = results.scoreType === 'Business Freedom Score';
  const bookingBaseUrl = isBusinessFreedom ? FREEDOM_BOOKING_URL : RECOVERY_BOOKING_URL;
  const bookingParams = new URLSearchParams({
    name: `${lead.firstName || ''} ${lead.lastName || ''}`.trim(),
    company: lead.companyName || '',
    email: lead.email || '',
    phone: lead.phone || '',
    website: lead.website || '',
    goal: report.goal || '',
    score: String(results.primaryScore ?? ''),
    score_type: results.scoreType,
    ...(results.topLeak?.id ? { primary_leak: results.topLeak.id } : {}),
  });
  const bookingHref = appendUtmToUrl(`${bookingBaseUrl}?${bookingParams.toString()}`);
  const bookingLabel = isBusinessFreedom ? 'Book your Business Freedom Review' : 'Book your Hidden Profit Recovery Review';

  return (
    <div className="min-h-[80vh] bg-page text-ink print:bg-white">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between print:hidden">
          <Link to="/hidden-profit" className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-soft">
            Lillian Management
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink-soft"
          >
            Print or save PDF
          </button>
        </div>

        <header className="border-b border-line pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Hidden Profit Check-Up</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Your written report</h1>
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            Prepared for <strong className="text-ink">{lead.firstName} {lead.lastName}</strong>
            {lead.companyName ? <> at <strong className="text-ink">{lead.companyName}</strong></> : null}
            {' '}on {formatDate(report.submittedAt)}.
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">{results.scoreType}</p>
            <p className="mt-3 text-5xl font-bold text-accent">{typeof results.primaryScore === 'number' ? <>{results.primaryScore}<span className="text-lg text-ink-faint">/100</span></> : 'N/A'}</p>
            <p className="mt-2 text-sm font-semibold text-warn">{results.scoreLabel}</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">Modeled annual opportunity</p>
            <p className="mt-3 text-3xl font-bold text-ink">
              {results.estimate.modeled
                ? <>{formatCurrency(results.estimate.annualLow)}–{formatCurrency(results.estimate.annualHigh)}</>
                : 'Not modeled yet'}
            </p>
            <p className="mt-2 text-xs leading-5 text-ink-soft">
              {results.estimate.modeled
                ? 'Gross profit at an assumed margin, built from the answers you gave us. Not verified revenue, not collected cash, and not a guarantee.'
                : 'This result did not include the answers the model needs. We build the range together on the review call instead of guessing at it here.'}
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-line bg-raise p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Where it is going</p>
          <h2 className="mt-2 text-xl font-semibold text-ink">{results.topLeak ? results.topLeak.title : 'The largest single opportunity'}</h2>
          <p className="mt-1 text-sm text-ink-soft">
            {results.topLeak
              ? <>Modeled at {formatCurrency(results.topLeak.annualLow)}–{formatCurrency(results.topLeak.annualHigh)} a year on its own.</>
              : 'Modeled with you on the review call once the inputs are confirmed.'}
          </p>
          <div className="mt-5 border-t border-line pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Your highest-leverage next move</p>
            <p className="mt-2 text-lg font-semibold text-ink">{results.recommendedMission}</p>
          </div>
        </section>

        {results.estimate.modeled ? (
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-ink">How the number is built</h2>
            <div className="mt-3 overflow-hidden rounded-2xl border border-line">
              {results.estimate.breakdown.map((item) => (
                <div key={item.id} className="border-b border-line bg-surface p-5 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="text-sm font-semibold text-accent">
                      {formatCurrency(item.amountLow)}–{formatCurrency(item.amountHigh)}
                    </p>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-ink-soft">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-ink">The inputs you gave us</h2>
          <p className="mt-1 text-xs text-ink-soft">
            Every line below came from your own answers, plus the two stated assumptions. If any of it is wrong, the range moves — change one and tell us.
          </p>
          <ul className="mt-3 grid gap-y-2 rounded-2xl border border-line bg-surface p-5 text-sm">
            {results.inputsUsed.map((line) => (
              <li key={line} className="text-ink-soft">{line}</li>
            ))}
            {results.estimate.modeled ? (
              <li className="mt-1 border-t border-line pt-3 text-xs leading-5 text-ink-faint">{results.estimate.confidenceLabel}</li>
            ) : null}
          </ul>
          {results.estimate.unmodelled.length ? (
            <p className="mt-3 text-xs leading-5 text-ink-faint">
              Not modelled from this submission: {results.estimate.unmodelled.join('; ')}. Those are confirmed live on the review call rather than assumed here.
            </p>
          ) : null}
        </section>

        {report.pd2?.scores ? (
          <section className="mt-8 rounded-2xl border border-line bg-raise p-6">
            <h2 className="text-xl font-semibold text-ink">Where your hidden profit is stuck</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Three systems determine how much profit a service business keeps: getting found, converting
              demand into booked revenue, and making each customer worth more over time. Scores run 0–100 —
              higher means that system is already working for you.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ['Getting found', report.pd2.scores.acquisition],
                ['Getting booked', report.pd2.scores.conversion],
                ['Customer value', report.pd2.scores.monetization],
              ].map(([label, cat]) => (
                <div key={label} className="rounded-xl border border-line bg-surface p-4">
                  <div className="text-xs font-semibold tracking-[0.2em] text-ink-faint uppercase">{label}</div>
                  <div className="display-2 mt-2 text-ink">{cat?.score ?? '—'}</div>
                  <div className="mt-1 text-sm text-ink-soft">{cat?.band ? cat.band.replace(/-/g, ' ') : 'not enough data'}</div>
                </div>
              ))}
            </div>
            {report.pd2.overall !== null && report.pd2.overall !== undefined ? (
              <p className="mt-5 text-sm text-ink-soft">
                Overall hidden profit score: <span className="font-semibold text-ink">{report.pd2.overall}/100</span>
                {report.pd2.primaryWeakness ? <> — the system to address first is <span className="font-semibold text-ink">{(REPORT_CATEGORY_LABELS as Record<string, string>)[report.pd2.primaryWeakness] || report.pd2.primaryWeakness}</span>.</> : null}
              </p>
            ) : (
              <p className="mt-5 text-sm text-ink-faint">Provisional result — some sections had insufficient answers, so no overall score is shown.</p>
            )}
            {report.recommendedPackage ? (
              <p className="mt-4 text-sm text-ink-soft">
                Based on these numbers, the growth package that fits is{' '}
                <span className="font-semibold text-ink">{(PACKAGE_NAMES as Record<string, string>)[report.recommendedPackage] || report.recommendedPackage}</span>. We
                will confirm it together on the review call before anything is proposed.
              </p>
            ) : null}
          </section>
        ) : null}
        <section className="mt-8 rounded-2xl border border-line bg-surface p-6 print:hidden">
          <h2 className="text-lg font-semibold text-ink">Walk through this together</h2>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            The review is where we test these assumptions against your actual call log, estimate pipeline and
            customer list, and pick the one mission worth running first. Nothing is sold on this call.
          </p>
          <a
            href={bookingHref}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-ink"
          >
            {bookingLabel}
          </a>
        </section>

        <section className="mt-8 border-t border-line pt-5">
          <p className="text-xs leading-5 text-ink-faint">
            This report is a directional model based on the answers provided on {formatDate(report.submittedAt)}.
            It is not verified revenue, a guarantee, financial advice, or a business valuation. Figures are
            estimates and may be wrong if the inputs are wrong. Keep this link private, since anyone holding it can
            read the report.
          </p>
          <p className="mt-3 text-xs text-ink-faint">Lillian Management LLC · Hidden Profit Check-Up</p>
        </section>
      </div>
    </div>
  );
}
