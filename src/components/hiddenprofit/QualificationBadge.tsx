import type { QualificationTier, QualificationResult } from '../../lib/qualificationUtils';

const TIER_STYLES: Record<QualificationTier, { bg: string; border: string; text: string; badge: string }> = {
  A: {
    bg: 'bg-[#0a2a1a]',
    border: 'border-[#0a7d3e]',
    text: 'text-[#4ade80]',
    badge: 'bg-[#0a7d3e] text-white',
  },
  B: {
    bg: 'bg-[#2a2510]',
    border: 'border-[#4a3f12]',
    text: 'text-[#fbbf24]',
    badge: 'bg-[#4a3f12] text-[#fbbf24]',
  },
  C: {
    bg: 'bg-[#0a1820]',
    border: 'border-[#2d5364]',
    text: 'text-[#b8d9e5]',
    badge: 'bg-[#2d5364] text-[#b8d9e5]',
  },
};

/**
 * Displays the qualification tier (A/B/C) with label, description, and reasons.
 */
export function QualificationBadge({ qualification }: { qualification: QualificationResult }) {
  const styles = TIER_STYLES[qualification.tier];

  return (
    <div className={`rounded-2xl border ${styles.border} ${styles.bg} p-6 shadow-sm`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#7a9caa]">customer qualification</p>
          <div className="mt-2 flex items-center gap-3">
            <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${styles.badge} text-sm font-bold`}>
              {qualification.tier}
            </span>
            <span className={`text-lg font-bold ${styles.text}`}>{qualification.label}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#7a9caa]">Priority Score</p>
          <p className={`text-2xl font-bold ${styles.text}`}>{qualification.priorityScore}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-[#a5c2cf]">{qualification.description}</p>

      {qualification.reasons.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#7a9caa]">Why this tier</p>
          <ul className="mt-2 space-y-1.5">
            {qualification.reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-2 text-sm text-[#d2ecf6]">
                <span className="mt-0.5 text-[#69d4ff]">●</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}