import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScorecardShell } from '../components/scorecard/ScorecardShell';
import { trackEvent } from '../lib/analytics';
import { scorecardAssessmentPath, scorecardBookPath } from '../lib/site';

const trustBullets = [
  'Built for local service business owners',
  'Reveals hidden profit and exit-readiness gaps',
  'Personalized recommendations based on your answers',
  'No pressure. No generic report. Just clarity.',
];

const discoveries = [
  'Where speed-to-customer and after-hours handling may be draining booked work',
  'How owner dependence may be lowering freedom and buyer confidence',
  'Which system, documentation, or financial gaps may create avoidable risk',
  'What likely deserves attention first before pursuing a sale or transition',
];

const scoreMeasures = [
  'Hidden Profit',
  'Fast Response',
  'Owner Dependency',
  'Systems & Documentation',
  'Exit Readiness',
];

export default function ScorecardLandingPage() {
  useEffect(() => {
    trackEvent('scorecard_landing_viewed');
  }, []);

  return (
    <ScorecardShell
      eyebrow="Legacy Readiness Scorecard"
      title="Get Your Free Hidden Profit + Exit Readiness Score in Under 90 Seconds"
      subtitle="Most business owners don’t lose value because the company is bad. They lose value because buyers see risk: missed customers, weak systems, owner dependence, messy records, and no clear exit plan."
    >
      <div className="space-y-6">
        <div className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to={scorecardAssessmentPath}
              onClick={() => trackEvent('scorecard_started', { location: 'landing_hero' })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90 sm:text-base"
            >
              Start My Free Scorecard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={scorecardBookPath}
              onClick={() => trackEvent('scorecard_booking_clicked', { location: 'landing_secondary' })}
              className="inline-flex items-center justify-center rounded-full border border-[#1e6f8a] px-6 py-4 text-sm font-semibold text-[#d8eef7] transition hover:border-[#69d4ff] hover:text-white sm:text-base"
            >
              Book My Free Exit Readiness Review
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustBullets.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#032636] bg-[#071119] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#69d4ff]" />
                <p className="text-sm leading-6 text-[#d8eef7]">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3 text-[#69d4ff]">
              <TrendingUp className="h-5 w-5" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em]">What you’ll discover</p>
            </div>
            <div className="space-y-4">
              {discoveries.map((item) => (
                <div key={item} className="rounded-2xl border border-[#231d14] bg-[#0d0d0d] p-4 text-sm leading-6 text-[#d8eef7]">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3 text-[#69d4ff]">
              <Target className="h-5 w-5" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em]">Who this is for</p>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#d8eef7]">
              <p>Built for local service business owners doing roughly $500k–$10M in annual revenue who want more profit, less chaos, less owner dependence, and a cleaner future exit.</p>
              <p>Especially relevant for HVAC, plumbing, roofing, electrical, landscaping, driveway, and other home or professional service companies where customer response, system maturity, and transferability shape value.</p>
            </div>
          </section>
        </div>

        <section className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-3 text-[#69d4ff]">
            <ShieldCheck className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em]">What the score measures</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {scoreMeasures.map((item) => (
              <div key={item} className="rounded-2xl border border-[#231d14] bg-[#0c0c0c] p-4 text-center text-sm font-medium text-white">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-[#1e6f8a] bg-gradient-to-r from-[#08131a] to-[#032636] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">Start with clarity, then decide what deserves attention first.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c6dfeb]">
            This is an educational diagnostic designed to help reveal profit, freedom, and buyer-readiness gaps. It is not financial, legal, tax, investment, or valuation advice.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              to={scorecardAssessmentPath}
              onClick={() => trackEvent('scorecard_started', { location: 'landing_bottom' })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90 sm:text-base"
            >
              Start My Free Scorecard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={scorecardBookPath}
              onClick={() => trackEvent('scorecard_booking_clicked', { location: 'landing_bottom' })}
              className="inline-flex items-center justify-center rounded-full border border-[#1e6f8a] px-6 py-4 text-sm font-semibold text-[#d8eef7] transition hover:border-[#69d4ff] hover:text-white sm:text-base"
            >
              Book My Free Exit Readiness Review
            </Link>
          </div>
        </section>
      </div>
    </ScorecardShell>
  );
}
