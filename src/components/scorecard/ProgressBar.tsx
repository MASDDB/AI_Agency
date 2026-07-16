interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.max(0, Math.min(100, Math.round((current / total) * 100)));

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#7ea0af]">
        <span>Progress</span>
        <span>{current}/{total}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#0c1b24]">
        <div className="h-full rounded-full bg-gradient-to-r from-[#69d4ff] via-[#3da8d0] to-[#032636] transition-all duration-300" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
