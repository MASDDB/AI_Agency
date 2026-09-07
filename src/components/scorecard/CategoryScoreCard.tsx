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
      ? 'border-[#0f5b77] bg-[#071d27] text-[#8fe7ff]'
      : score >= 60
        ? 'border-[#1e6f8a] bg-[#0a2230] text-[#69d4ff]'
        : score >= 40
          ? 'border-[#2d5364] bg-[#0a1820] text-[#b8d9e5]'
          : 'border-[#5a2f3f] bg-[#1a0d12] text-[#ff9db8]';

  return (
    <div className={`rounded-3xl border p-5 ${tone}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7ea0af]">Category Score</p>
          <h3 className="mt-2 text-lg font-semibold text-white">{category}</h3>
          <p className="mt-2 text-sm leading-6 text-[#a5c2cf]">{descriptions[category]}</p>
        </div>
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-current/30 text-2xl font-semibold">
          {score}
        </div>
      </div>
    </div>
  );
}
