import { ScorecardShell } from '../components/scorecard/ScorecardShell';

export default function ScorecardPrivacyPage() {
  return (
    <ScorecardShell
      eyebrow="Privacy"
      title="Scorecard privacy and communication notice"
      subtitle="We only ask for the information needed to deliver your score, your personalized roadmap, and follow-up communication you explicitly consent to receive."
    >
      <div className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
        <div className="space-y-5 text-sm leading-7 text-[#d8eef7]">
          <p>
            By submitting the Legacy Readiness Scorecard, you agree that Lillian Management may use the information you provide to calculate your score, send your results, and follow up regarding related services or review options.
          </p>
          <p>
            We do not represent this score as legal, tax, financial, lending, investment, or valuation advice. It is an educational diagnostic based on the information you provided.
          </p>
          <p>
            Your responses may be stored in internal systems or workflow tools configured by Lillian Management, including webhook, CRM, scheduling, email, SMS, or automation platforms used to deliver scorecard results and review invitations.
          </p>
          <p>
            If you need broader website privacy terms, you can also review the main Lillian Management privacy policy on the primary site.
          </p>
        </div>
      </div>
    </ScorecardShell>
  );
}
