import type { QualificationTier, QualificationResult } from '../../lib/qualificationUtils';

const TIER_STYLES: Record<QualificationTier, { bg: string; border: string; text: string; badge: string }> = {
  A: {
    bg: 'bg-good/10',
    border: 'border-good',
    text: 'text-good',
    badge: 'bg-good text-ink',
  },
  B: {
    bg: 'bg-warn/10',
    border: 'border-warn/40',
    text: 'text-warn',
    badge: 'bg-warn/10 text-warn',
  },
  C: {
    bg: 'bg-surface',
    border: 'border-line',
    text: 'text-ink-soft',
    badge: 'bg-line text-ink-soft',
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
          <p className="text-xs font-semibold  text-ink-faint">customer qualification</p>
          <div className="mt-2 flex items-center gap-3">
            <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${styles.badge} text-sm font-bold`}>
              {qualification.tier}
            </span>
            <span className={`text-lg font-bold ${styles.text}`}>{qualification.label}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-ink-faint">Priority Score</p>
          <p className={`text-2xl font-bold ${styles.text}`}>{qualification.priorityScore}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-soft">{qualification.description}</p>

      {qualification.reasons.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold  text-ink-faint">Why this tier</p>
          <ul className="mt-2 space-y-1.5">
            {qualification.reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-0.5 text-accent">●</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}