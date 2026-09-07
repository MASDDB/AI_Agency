import { useEffect } from 'react';
import { ArrowRight, Download, PhoneCall } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { CategoryScoreCard } from '../components/scorecard/CategoryScoreCard';
import { ScorecardShell } from '../components/scorecard/ScorecardShell';
import { trackEvent } from '../lib/analytics';
import {
  getIssueCopy,
  getScoreInterpretation,
  scorecardResultsStorageKey,
  type ScoreCategory,
  type ScorecardLead,
  type ScorecardResults,
} from '../lib/scorecard';
import { bookingUrl, scorecardAssessmentPath, scorecardBookPath } from '../lib/site';

interface StoredScorecardPayload {
  customer: ScorecardLead;
  results: ScorecardResults;
  bookingUrl?: string;
  localFallback?: boolean;
  message?: string;
}

const resultCards: Array<{ key: keyof ScorecardResults; label: ScoreCategory }> = [
  { key: 'hiddenProfitScore', label: 'Hidden Profit Score' },
  { key: 'speedToLeadScore', label: 'Speed-to-customer Score' },
  { key: 'ownerDependencyScore', label: 'Owner Dependency Score' },
  { key: 'systemsDocumentationScore', label: 'Systems & Documentation Score' },
  { key: 'exitReadinessScore', label: 'Exit Readiness Score' },
];

const getStoredPayload = (): StoredScorecardPayload | null => {
  if (typeof window === 'undefined') return null;

  const raw = window.sessionStorage.getItem(scorecardResultsStorageKey);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as StoredScorecardPayload;
  } catch {
    return null;
  }
};

export default function ScorecardResultsPage() {
  const payload = getStoredPayload();
  const results = payload?.results;

  useEffect(() => {
    if (!results) return;
    trackEvent('scorecard_results_viewed', {
      overallScore: results.overallScore,
      scoreLabel: results.scoreLabel,
      lowestScoreCategory: results.lowestScoreCategory,
    });
  }, [results]);

  if (!payload || !results) {
    return <Navigate to={scorecardAssessmentPath} replace />;
  }

  const { lead, localFallback, message } = payload;
  const resolvedBookingUrl = payload.bookingUrl || bookingUrl;
  const interpretation = getScoreInterpretation(results.overallScore);

  return (
    <ScorecardShell
      eyebrow="Your Legacy Readiness Score"
      title={`${results.overallScore}/100 — ${results.scoreLabel}`}
      subtitle={interpretation}
    >
      <div className="space-y-6">
        <section className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#69d4ff]">Prepared for {lead.firstName} {lead.lastName}</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Status: {results.scoreLabel}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#a5c2cf]">{interpretation}</p>
            </div>
            <div className="rounded-3xl border border-[#1e6f8a] bg-[#071923] px-5 py-4 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#a5c2cf]">Recommended Next Step</p>
              <p className="mt-2 text-lg font-semibold text-white">{results.recommendedOffer}</p>
            </div>
          </div>

          {localFallback ? (
            <div className="mt-5 rounded-2xl border border-[#1e6f8a] bg-[#071923] px-4 py-3 text-sm leading-6 text-[#d8eef7]">
              {message || 'Local results were generated because the configured API endpoint was unavailable. Your deployment webhook can still be enabled later without changing the score experience.'}
            </div>
          ) : null}
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          {resultCards.map((card) => (
            <CategoryScoreCard key={card.label} category={card.label} score={results[card.key] as number} />
          ))}
        </section>

        <section className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
            <div>
              <h3 className="text-xl font-semibold text-white">Top 3 priority gaps</h3>
              <div className="mt-5 space-y-4">
                {results.topPriorityGaps.map((category, index) => {
                  const copy = getIssueCopy(category);
                  return (
                    <div key={category} className="rounded-3xl border border-[#032636] bg-[#071119] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#69d4ff]">Priority {index + 1}</p>
                      <h4 className="mt-2 text-lg font-semibold text-white">{category}</h4>
                      <div className="mt-3 space-y-3 text-sm leading-6 text-[#d8eef7]">
                        <p><span className="font-semibold text-white">What is the issue?</span> {copy.issue}</p>
                        <p><span className="font-semibold text-white">Why does it matter?</span> {copy.why}</p>
                        <p><span className="font-semibold text-white">When does it become urgent?</span> {copy.urgent}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-[#1e6f8a] bg-gradient-to-b from-[#08131a] to-[#032636] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#69d4ff]">Recommended next steps</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Book your free Hidden Profit + Exit Readiness Review</h3>
              <p className="mt-3 text-sm leading-7 text-[#d8eef7]">
                In this review, we’ll look at your score, identify the biggest hidden profit gap, and map the fastest path to more profit, less owner dependence, and a cleaner future exit.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  to={scorecardBookPath}
                  onClick={() => trackEvent('scorecard_booking_clicked', { location: 'results_primary' })}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Book a Free Review <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('scorecard_download_clicked', { location: 'results_print' });
                    window.print();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5e4b27] px-6 py-4 text-sm font-semibold text-white transition hover:border-[#c7a45c] hover:text-white"
                >
                  Download My Roadmap <Download className="h-4 w-4" />
                </button>
                <a
                  href={resolvedBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3b3325] px-6 py-4 text-sm font-semibold text-[#d8eef7] transition hover:border-[#5e4b27] hover:text-white"
                >
                  Open Booking Link <PhoneCall className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-5 text-xs leading-6 text-[#8fb2c1]">
                This report is educational and diagnostic only. It can help reveal risk and opportunity, but it is not legal, tax, investment, lending, or valuation advice.
              </p>
            </div>
          </div>
        </section>
      </div>
    </ScorecardShell>
  );
}
