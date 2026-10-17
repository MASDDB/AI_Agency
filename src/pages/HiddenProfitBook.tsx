import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { trackFunnelPageView, trackBookingClicked } from '../lib/funnelAnalytics';
import { trackEvent } from '../lib/analytics';
import { appendUtmToUrl } from '../lib/utmUtils';

const BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';

export default function HiddenProfitBook(): React.ReactElement {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [bookingUrl, setBookingUrl] = useState<string>(BOOKING_URL);

  useEffect(() => {
    trackFunnelPageView('hidden_profit_book');

    // Build booking URL with pre-filled data from qualification
    const params = new URLSearchParams();
    const firstName = searchParams.get('first_name');
    const lastName = searchParams.get('last_name');
    const email = searchParams.get('email');
    const phone = searchParams.get('phone');
    const company = searchParams.get('company');
    const trade = searchParams.get('trade');
    const tier = searchParams.get('tier');

    if (firstName) params.set('name', `${firstName} ${lastName ?? ''}`.trim());
    if (email) params.set('email', email);
    if (company) params.set('a1', company);
    if (phone) params.set('a2', phone);
    if (trade) params.set('a3', trade);
    if (tier) params.set('a4', `Qualification: Tier ${tier}`);

    const query = params.toString();
    const base = query ? `${BOOKING_URL}?${query}` : BOOKING_URL;
    setBookingUrl(appendUtmToUrl(base));
  }, [searchParams]);

  const handleBookingClick = (): void => {
    trackBookingClicked('book_page', searchParams.get('tier') ?? undefined);
    trackEvent('booking_completed');
    // Navigate to thank-you after a brief delay (cal.com opens in new tab)
    setTimeout(() => navigate('/hidden-profit/thank-you'), 1000);
  };

  const tier = searchParams.get('tier');
  const firstName = searchParams.get('first_name') ?? 'there';

  return (
    <div className="min-h-[80vh] bg-page text-ink">
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          {tier && (
            <div className="mb-4 inline-flex rounded-full bg-raise px-3 py-1 text-xs font-semibold  text-accent">
              {tier === 'A' ? 'Priority customer — Tier A' : `Tier ${tier}`}
            </div>
          )}
          <h1 className="mb-3 text-3xl font-bold text-ink sm:text-4xl">
            Book Your Hidden Profit Review
          </h1>
          <p className="text-lg text-ink-soft">
            {firstName}, this is not a sales call. We'll review your diagnostic results,
            validate your estimated profit leakage, identify your first Revenue Recovery Mission,
            and determine whether Lillian Management can create measurable ROI.
          </p>
        </div>

        {/* What to expect */}
        <div className="mb-8 rounded-2xl border border-line bg-surface p-6">
          <h2 className="mb-4 text-sm font-semibold  text-accent">What to Expect</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-ink-soft">
              <span className="mt-0.5 text-accent">1.</span>
              <span>We'll walk through your diagnostic results and validate the estimated profit leakage</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-ink-soft">
              <span className="mt-0.5 text-accent">2.</span>
              <span>We'll identify your first Revenue Recovery Mission — the highest-impact area to attack</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-ink-soft">
              <span className="mt-0.5 text-accent">3.</span>
              <span>We'll determine together whether Lillian Management can create measurable ROI for your business</span>
            </li>
          </ul>
          <p className="mt-4 text-sm text-ink-faint">Approximately 30 minutes. No obligation.</p>
        </div>

        {/* Calendar embed */}
        <div className="rounded-2xl border border-line bg-page p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-ink">Select Your Time</h2>
            <span className="text-xs text-ink-faint">Powered by Cal.com</span>
          </div>
          {/* Embedded calendar */}
          <div className="overflow-hidden rounded-lg border border-line">
            <iframe
              src={bookingUrl}
              title="Schedule Your Hidden Profit Review"
              className="w-full"
              style={{ minHeight: '600px', border: 'none', backgroundColor: 'transparent' }}
              loading="lazy"
            />
          </div>

          {/* Fallback link */}
          <div className="mt-4 text-center">
            <p className="mb-2 text-sm text-ink-faint">Having trouble with the calendar above?</p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              onClick={handleBookingClick}
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-ink transition hover:bg-accent"
            >
              Open Calendar in New Tab →
            </a>
          </div>
        </div>

        {/* Pre-call prep */}
        <div className="mt-8 rounded-2xl border border-line bg-page p-6">
          <h2 className="mb-4 text-sm font-semibold  text-ink-faint">Prepare for the Call (Optional but Helpful)</h2>
          <p className="text-sm text-ink-soft">If you have these handy, it'll make the call more productive:</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-start gap-2 text-sm text-ink-faint">
              <span className="text-accent">•</span> CRM access or high-level customer/call numbers
            </li>
            <li className="flex items-start gap-2 text-sm text-ink-faint">
              <span className="text-accent">•</span> Recent estimates or quotes (count, not financials)
            </li>
            <li className="flex items-start gap-2 text-sm text-ink-faint">
              <span className="text-accent">•</span> Rough customer database size
            </li>
          </ul>
          <p className="mt-3 text-xs text-ink-faint">No sensitive financial documents needed for this call.</p>
        </div>
      </section>
    </div>
  );
}