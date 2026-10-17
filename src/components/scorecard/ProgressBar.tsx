interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.max(0, Math.min(100, Math.round((current / total) * 100)));

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-ink-faint">
        <span>Progress</span>
        <span>{current}/{total}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-raise">
        <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
