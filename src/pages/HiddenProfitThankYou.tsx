import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { trackFunnelPageView } from '../lib/funnelAnalytics';
import { trackEvent } from '../lib/analytics';
import { clearUtmParams } from '../lib/utmUtils';

interface ScoreSummary {
  hiddenProfitScore: number;
  exitReadinessScore: number;
  estimatedLow: number;
  estimatedHigh: number;
  primaryLeak: string;
  recommendedMission: string;
  tier: string;
}

export default function HiddenProfitThankYou(): React.ReactElement {
  const [searchParams] = useSearchParams();
  const [summary, setSummary] = useState<ScoreSummary | null>(null);

  useEffect(() => {
    trackFunnelPageView('hidden_profit_thank_you');
    trackEvent('booking_completed');
    // Clear UTM params now that the funnel is complete
    clearUtmParams();

    // Build score summary from URL params
    const s: ScoreSummary = {
      hiddenProfitScore: parseInt(searchParams.get('score') ?? '0') || 0,
      exitReadinessScore: parseInt(searchParams.get('exit_score') ?? '0') || 0,
      estimatedLow: parseInt(searchParams.get('profit_low') ?? '0') || 0,
      estimatedHigh: parseInt(searchParams.get('profit_high') ?? '0') || 0,
      primaryLeak: searchParams.get('primary_leak') ?? '',
      recommendedMission: searchParams.get('mission') ?? '',
      tier: searchParams.get('tier') ?? 'B',
    };
    setSummary(s);
  }, [searchParams]);

  const firstName = searchParams.get('first_name') ?? '';

  const formatCurrency = (v: number): string =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);

  return (
    <div className="min-h-[80vh] bg-page text-ink">
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-16 sm:px-6 lg:px-8">
        {/* Confirmation */}
 <div className="mb-8 rounded-2xl border border-good bg-good/10 p-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-good">
            <svg className="h-8 w-8 text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mb-2 text-3xl font-bold text-ink">
            You're Booked In{firstName ? `, ${firstName}` : ''}!
          </h1>
          <p className="text-lg text-good">
            Your Hidden Profit Review is scheduled.
          </p>
        </div>

        {/* What happens next */}
        <div className="mb-8 rounded-2xl border border-line bg-surface p-6">
          <h2 className="mb-4 text-sm font-semibold  text-accent">What Happens Next</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-ink">1</span>
              <div>
                <h3 className="text-sm font-semibold text-ink">Confirmation Email</h3>
                <p className="text-sm text-ink-soft">You'll receive a calendar invite and confirmation email shortly.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-ink">2</span>
              <div>
                <h3 className="text-sm font-semibold text-ink">Pre-Call Prep (Optional)</h3>
                <p className="text-sm text-ink-soft">
                  Gather your rough customer numbers, recent estimate count, and customer database size.
                  No sensitive financial documents needed.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-ink">3</span>
              <div>
                <h3 className="text-sm font-semibold text-ink">The Call (~30 min)</h3>
                <p className="text-sm text-ink-soft">
                  We'll review your results, validate the profit leakage estimate, identify your first
                  Revenue Recovery Mission, and determine whether Lillian Management can create measurable ROI.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Score summary (if available) */}
        {summary && (summary.hiddenProfitScore > 0 || summary.estimatedLow > 0) && (
          <div className="mb-8 rounded-2xl border border-line bg-page p-6">
            <h2 className="mb-4 text-sm font-semibold  text-ink-faint">Your Score Summary</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">

              {/* Hidden Profit Score */}
              <div className="rounded-lg border border-line bg-page p-4">
                <p className="text-xs text-ink-faint">Hidden Profit Score</p>
                <p className="mt-1 text-2xl font-bold text-accent">{summary.hiddenProfitScore || '—'}</p>
              </div>

              {/* Exit Readiness */}
              <div className="rounded-lg border border-line bg-page p-4">
                <p className="text-xs text-ink-faint">Exit Readiness</p>
                <p className="mt-1 text-2xl font-bold text-good">{summary.exitReadinessScore || '—'}</p>
              </div>

              {/* Estimated Opportunity */}
              {summary.estimatedLow > 0 && (
                <div className="col-span-2 rounded-lg border border-line bg-surface p-4">
                  <p className="text-xs text-ink-faint">Estimated Annual Opportunity</p>
                  <p className="mt-1 text-xl font-bold text-accent">
                    {formatCurrency(summary.estimatedLow)}–{formatCurrency(summary.estimatedHigh)}
                  </p>
                </div>
              )}

              {/* Primary Leak */}
              {summary.primaryLeak && (
                <div className="col-span-2 rounded-lg border border-line bg-page p-4">
                  <p className="text-xs text-ink-faint">Top Revenue Leak</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{summary.primaryLeak}</p>
                </div>
              )}

              {/* Recommended Mission */}
              {summary.recommendedMission && (
                <div className="col-span-2 rounded-lg border border-line bg-page p-4">
                  <p className="text-xs text-ink-faint">Recommended First Mission</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{summary.recommendedMission}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Case study preview */}
        <div className="mb-8 rounded-2xl border border-line bg-page p-6">
          <h2 className="mb-2 text-sm font-semibold  text-ink-faint">Case Study Preview</h2>
          <div className="rounded-lg border border-line bg-page p-4">
            <p className="text-xs text-ink-faint">DEMO CONTENT — Replace with verified customer results</p>
            <h3 className="mt-2 text-sm font-semibold text-ink">$3.2M HVAC Company — Missed Call Recovery</h3>
            <p className="mt-1 text-sm text-ink-soft">
              After installing AI reception, the company captured 340 previously missed calls over 60 days,
              generating 47 additional booked jobs and an estimated $66K in recovered revenue.
            </p>
            <p className="mt-2 text-sm text-ink-faint">
              <strong>Before:</strong> 28% of inbound calls going to voicemail during business hours.<br />
              <strong>Intervention:</strong> 24/7 AI reception with automated qualification and booking.<br />
              <strong>Result:</strong> Call capture rate improved from 72% to 97% within 30 days.
            </p>
          </div>
        </div>

        {/* Back to site */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-line px-6 py-2 text-sm text-ink-soft hover:border-accent hover:text-ink transition"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}