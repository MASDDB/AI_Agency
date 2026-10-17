import type { ScoreCategory } from '../../lib/scorecard';

interface CategoryScoreCardProps {
  category: ScoreCategory;
  score: number;
}

const descriptions: Record<ScoreCategory, string> = {
  'Hidden Profit Score': 'customer flow, after-hours capture, and follow-up leak detection.',
  'Speed-to-customer Score': 'How quickly and consistently new customer demand is captured.',
  'Owner Dependency Score': 'How strongly the business still relies on you personally.',
  'Systems & Documentation Score': 'Process clarity, documentation, and operational consistency.',
  'Exit Readiness Score': 'Financial cleanliness, due diligence posture, and buyer-readiness.',
};

export function CategoryScoreCard({ category, score }: CategoryScoreCardProps) {
  const tone =
    score >= 75
      ? 'border-line bg-raise text-accent'
      : score >= 60
        ? 'border-line bg-surface text-accent'
        : score >= 40
          ? 'border-line bg-surface text-ink-soft'
          : 'border-danger/35 bg-danger/10 text-danger';

  return (
    <div className={`rounded-3xl border p-5 ${tone}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">Category Score</p>
          <h3 className="mt-2 text-lg font-semibold text-ink">{category}</h3>
          <p className="mt-2 text-sm leading-6 text-ink-soft">{descriptions[category]}</p>
        </div>
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-current/30 text-2xl font-semibold">
          {score}
        </div>
      </div>
    </div>
  );
}
