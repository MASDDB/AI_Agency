import React from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { motion } from 'framer-motion';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-page py-16">

      <RouteMetadata
      title="Terms of Use | Lillian Management"
      description="Terms of use for the Lillian Management LLC website and services."
      robots="index, follow"
      />      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-accent bg-surface p-8"
        >
          <h1 className="mb-3 text-3xl font-bold text-ink">Terms and Conditions</h1>
          <p className="mb-8 text-sm text-ink-faint">Effective date: September 2, 2026</p>

          <div className="space-y-6 text-ink-soft">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Agreement and Eligibility</h2>
              <p>These Terms and Conditions govern your use of lillianmgmt.com, the Hidden Profit Check-Up, and services provided by Lillian Management LLC. By using the site or submitting information, you agree to these terms. If you use the site for a business, you represent that you are authorized to do so. If you do not agree, do not use the site.</p>
              <p className="mt-3">Our Privacy Policy describes how we handle SMS opt-in data and consent. SMS consent is optional, separate from acceptance of these Terms and Conditions, and is not a condition of purchase.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Educational Information, Not Advice</h2>
              <p>The Hidden Profit Check-Up and other site content are educational and diagnostic tools only. Results are based on information you provide and assumptions or benchmarks that may not fit your business. They are not legal, tax, accounting, financial, investment, lending, valuation, or employment advice, and they are not a guarantee of revenue, savings, profit, business value, or any other outcome. Obtain advice from qualified professionals before making business decisions.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">No Guarantee; Estimates</h2>
              <p>Any opportunity, savings, recovery, or financial figures shown are estimates, not promises. Actual results depend on your facts, implementation, market, customer behavior, and other factors. We do not guarantee that any recommendation will produce a particular result.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Acceptable Use</h2>
              <p>You may use the site only for lawful purposes. You may not interfere with the site, probe or defeat its security, submit malicious or misleading data, impersonate another person, infringe rights, scrape content in a way that burdens the site, or use the site to violate communication, privacy, or marketing laws.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Communications Consent</h2>
              <p>Submitting a phone number does not by itself authorize marketing calls or text messages. Marketing email, calls, and texts require the consent represented in the applicable form, where required by law. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to opt out of text messages and HELP for help. Use the unsubscribe link or contact us to opt out of marketing email. We may send non-marketing service messages necessary to provide a requested service, subject to applicable law.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Intellectual Property</h2>
              <p>Site content, branding, text, graphics, software, and other materials are owned by or licensed to Lillian Management LLC and are protected by applicable law. We grant you a limited, revocable, non-exclusive right to use the site for its intended purpose. You may not copy, modify, distribute, sell, or create derivative works from site content without written permission.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Third-Party Services and Links</h2>
              <p>The site may link to or use third-party services, including scheduling, analytics, hosting, CRM, email, and messaging providers. Their services and terms are governed by their own policies. We are not responsible for third-party content, availability, or practices.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Paid Services and Separate Agreements</h2>
              <p>Any paid service is governed by the applicable proposal, order, or written service agreement. That agreement controls if it conflicts with these site terms. Fees, scope, implementation requirements, cancellation, and refund terms will be stated in the applicable agreement. Nothing on this site creates a client engagement or professional relationship by itself.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Disclaimers and Liability</h2>
              <p>To the fullest extent permitted by law, the site and its content are provided “as is” and “as available,” without warranties of any kind, express or implied. Lillian Management LLC will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or lost profits, revenue, data, or business opportunity, arising from your use of the site or reliance on its content. Nothing in these terms excludes liability that cannot lawfully be excluded.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Indemnification and Changes</h2>
              <p>You agree to defend and indemnify Lillian Management LLC and its owners, officers, contractors, and service providers from claims arising from your unlawful use of the site, violation of these terms, or infringement of another person’s rights. We may change, suspend, or discontinue site features at any time. We may update these terms by posting a revised version and effective date.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Governing Law and Contact</h2>
              <p>These terms are governed by Illinois law, without regard to conflict-of-law rules. Subject to any legally required venue, disputes will be brought in the state or federal courts located in Illinois. Contact us at <a className="text-accent hover:underline" href="mailto:support@lillianmgmt.com">support@lillianmgmt.com</a>.</p>
              <address className="mt-3 not-italic">
                Lillian Management LLC<br />
                18141 Dixie Hwy, Ste 202 #258<br />
                Homewood, IL 60430<br />
                United States
              </address>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
