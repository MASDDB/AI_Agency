import { useEffect, useRef } from 'react';
import { trackNinetyDaySectionViewed } from '../../lib/funnelAnalytics';

interface TimelinePhase {
  phase: string;
  title: string;
  description: string;
  outcomes: string[];
}

const PHASES: TimelinePhase[] = [
  {
    phase: 'Days 1–30',
    title: 'Find the Leaks',
    description: 'Run the Hidden Profit Assessment, identify your primary leak, and launch your first mission — usually database reactivation or call answering coverage.',
    outcomes: [
      'Hidden Profit + Exit Readiness scores documented',
      'Primary revenue leak quantified in dollars',
      'First mission activated with measurable targets',
    ],
  },
  {
    phase: 'Days 31–60',
    title: 'Fix the Leaks',
    description: 'Your first mission is producing results. We add the second mission based on your scores — typically follow-up recovery work or data room preparation.',
    outcomes: [
      'Reactivation campaign or after-hours call coverage live',
      'Follow-up sequences running on every new estimate',
      'Weekly KPI scoreboard showing booked jobs and recovered revenue',
    ],
  },
  {
    phase: 'Days 61–90',
    title: 'Compound the Gains',
    description: 'Systems are running. We measure the dollar impact, document what\'s working, and plan the next quarter — whether that\'s hardening, data room, or scaling.',
    outcomes: [
      'Documented EBITDA improvement from leak fixes',
      'SOPs and documentation updated for transferability',
      '90-day review and next-quarter mission plan',
    ],
  },
];

export function NinetyDaySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackNinetyDaySectionViewed();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <div className="text-center">
        <p className="mb-3 text-xs font-semibold  text-accent">The 90-Day Transformation</p>
        <h2 className="text-3xl font-bold text-ink md:text-4xl">
          From Leaking to Profitable in 90 Days
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-ink-soft md:text-base">
          You don&apos;t need a 12-month transformation. You need to find the biggest leak, fix it fast, and compound from there.
          Here&apos;s what the first 90 days look like.
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {PHASES.map((phase, idx) => (
          <div key={phase.phase} className="relative rounded-2xl border border-line bg-page p-6 shadow-sm">
            {/* Timeline connector */}
            {idx < PHASES.length - 1 && (
              <div className="absolute left-8 top-full h-6 w-0.5 bg-line" aria-hidden="true" />
            )}

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full btn btn-primary btn-sheen font-bold text-accent-ink">
                {idx + 1}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold  text-accent">{phase.phase}</p>
                <h3 className="mt-1 text-xl font-bold text-ink">{phase.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{phase.description}</p>
                <ul className="mt-4 space-y-2">
                  {phase.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm text-ink">
                      <span className="mt-0.5 text-good">✓</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}