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
      subtitle="A plain-language summary for the Hidden Profit Check-Up. The full Privacy Policy also applies."
    >
      <div className="space-y-6 text-sm leading-relaxed text-[#a5c2cf]">
        <section>
          <h2 className="mb-2 text-lg font-bold text-white">What We Collect</h2>
          <p>We collect the contact information you submit, your assessment answers, calculated scores and estimates, booking details, referral/UTM parameters, and basic technical information such as pages viewed, browser/device data, cookies, and IP address.</p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Why We Use It</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>To deliver your Hidden Profit Check-Up results and requested follow-up.</li>
            <li>To personalize a review or booking and respond to your inquiry.</li>
            <li>To measure campaign performance, secure the site, prevent abuse, and improve the assessment.</li>
            <li>To send marketing email, calls, or texts only where you separately consent or applicable law permits.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Calls, Texts, and Email</h2>
          <p>Entering a phone number is not consent to marketing calls or texts. Any marketing SMS or call consent is separate and optional. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to opt out of texts and HELP for help. Use the unsubscribe link or contact us to opt out of marketing email. We honor opt-out requests promptly and within applicable legal time limits.</p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Sharing and Storage</h2>
          <p>We do not sell your personal information. We may use service providers for hosting, analytics, CRM, scheduling, email, messaging, security, and related operations. Assessment data may be stored in our browser storage and in systems used to deliver the assessment and follow-up. Do not submit sensitive financial or other highly sensitive information through this form.</p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Your Choices</h2>
          <p>You may request access, correction, deletion, or withdrawal of consent by emailing <a href="mailto:support@lillianmgmt.com" className="text-[#69d4ff] hover:underline">support@lillianmgmt.com</a>. You can clear local assessment data through your browser. See the <Link to="/privacy" className="text-[#69d4ff] hover:underline">full Privacy Policy</Link> for more information.</p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold text-white">Contact</h2>
          <address className="not-italic">Lillian Management LLC<br />18141 Dixie Hwy, Ste 202 #258<br />Homewood, IL 60430<br />United States</address>
        </section>

        <div className="mt-8 border-t border-[#032636] pt-5">
          <Link to="/hidden-profit" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">← Back to Assessment</Link>
        </div>
      </div>
    </FunnelShell>
  );
}
