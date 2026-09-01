import { Link } from 'react-router-dom';
import { FunnelShell } from '../components/hiddenprofit/FunnelShell';
import { trackFunnelPageView } from '../lib/funnelAnalytics';
import { useEffect } from 'react';

export default function HiddenProfitPrivacy() {
  useEffect(() => {
    trackFunnelPageView('hidden_profit_privacy');
  }, []);

  return (
    <FunnelShell
      eyebrow="Privacy"
      title="How We Handle Your Data"
      subtitle="Your trust matters. Here's exactly what we collect, how we use it, and the control you have."
    >
      <div className="space-y-6 text-sm leading-relaxed text-[#a5c2cf]">
        <section>
          <h2 className="mb-2 text-lg font-bold text-white">What We Collect</h2>
          <p>When you take the Hidden Profit Assessment, we collect:</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Your name, company name, email, and optionally phone and website</li>
            <li>Your answers to the 12 assessment questions</li>
            <li>UTM parameters from the link you used to reach us (source, medium, campaign)</li>
            <li>Calculated scores and estimates based on your answers</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">How We Use Your Data</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>To generate your personalized Hidden Profit Assessment results</li>
            <li>To pre-fill your information when you book a strategy call</li>
            <li>To understand which marketing channels bring qualified leads (via UTM tracking)</li>
            <li>To improve our scoring models and assessment accuracy</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">What We Don&apos;t Do</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>We don&apos;t sell your data to third parties</li>
            <li>We don&apos;t share your assessment results with other businesses</li>
            <li>We don&apos;t use your data for unrelated marketing</li>
            <li>We don&apos;t gate your results behind a paywall or a forced call</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Where Your Data Is Stored</h2>
          <p>
            Your assessment answers are stored in your browser&apos;s session storage and localStorage on your device.
            This includes the quiz draft (so you can resume if you navigate away) and UTM parameters (so we can attribute
            your visit if you book a call). We do not maintain a server-side database of assessment results during this
            early-access phase.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Analytics</h2>
          <p>
            We use Google Tag Manager to track events such as page views, quiz step completions, and booking clicks.
            These events are anonymized and aggregated — they don&apos;t include your personally identifiable information
            unless you voluntarily provide it in the assessment form.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Your Rights</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>You can retake the assessment at any time — your previous answers are overwritten</li>
            <li>You can clear your data by clearing your browser&apos;s localStorage and sessionStorage</li>
            <li>You can opt out of follow-up communications by replying &quot;stop&quot; to any text or clicking &quot;unsubscribe&quot; in any email</li>
            <li>You can request deletion of any information you shared during a strategy call by emailing support@lillianmgmt.com</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Contact</h2>
          <p>
            Questions about your data? Email us at{' '}
            <a href="mailto:support@lillianmgmt.com" className="text-[#69d4ff] hover:underline">support@lillianmgmt.com</a>
            {' '}or call{' '}
            <a href="tel:+18887258040" className="text-[#69d4ff] hover:underline">888-725-8040</a>.
          </p>
        </section>

        <div className="mt-8 border-t border-[#032636] pt-5">
          <Link
            to="/hidden-profit"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            ← Back to Assessment
          </Link>
        </div>
      </div>
    </FunnelShell>
  );
}