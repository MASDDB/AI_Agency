import { CalendarDays, CheckCircle2 } from 'lucide-react';
import { ScorecardShell } from '../components/scorecard/ScorecardShell';
import { trackEvent } from '../lib/analytics';
import { bookingUrl } from '../lib/site';

export default function ScorecardBookPage() {
  return (
    <ScorecardShell
      eyebrow="Free Review"
      title="Claim Your Free Hidden Profit + Exit Readiness Review"
      subtitle="In this review, we’ll look at your score, identify the biggest hidden profit gap, and map the fastest path to more profit, less owner dependence, and a cleaner future exit."
    >
      <div className="space-y-6">
        <section className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              'Review your score and the biggest risk signal buyers may see first',
              'Identify the highest-leverage hidden profit or owner-dependence issue',
              'Prioritize the next move without overloading your team',
              'Clarify which LAOS sprint or review path fits your business best',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#032636] bg-[#071119] p-4 text-sm leading-6 text-[#d8eef7]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#69d4ff]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-[#1e6f8a] bg-gradient-to-r from-[#08131a] to-[#032636] p-6 text-center sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#1e6f8a] bg-[#071923] text-[#69d4ff]">
            <CalendarDays className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-white">Book My Free Review</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#d8eef7]">
            Use the scheduling link below to claim your free Hidden Profit + Exit Readiness Review. If your calendar platform changes later, you can keep the same page and only update the booking environment variable.
          </p>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('scorecard_booking_clicked', { location: 'booking_page' })}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-7 py-4 text-sm font-semibold text-white transition hover:opacity-90 sm:text-base"
          >
            Book My Free Review
          </a>
          <p className="mt-4 text-xs leading-6 text-[#8fb2c1]">Default booking link: {bookingUrl}</p>
        </section>
      </div>
    </ScorecardShell>
  );
}
