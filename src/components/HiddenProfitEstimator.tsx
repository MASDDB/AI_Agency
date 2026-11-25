import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, TrendingUp } from 'lucide-react';

/**
 * The one live thing on the page.
 *
 * The visitor supplies the assumptions and the arithmetic is shown back to
 * them in words, so the figure is theirs, not a claim from us. Nothing here
 * needs a server, a network call, or a font: it is a few sliders and a sum.
 */

const DEFAULTS = {
  jobValue: 650,
  missedPerWeek: 6,
  recoverRate: 35,
};

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

/** Count to the new figure instead of snapping: 420ms, transform-free. */
function useCountUp(value: number) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      fromRef.current = value;
      setDisplay(value);
      return;
    }

    const from = fromRef.current;
    const start = performance.now();
    const duration = 420;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + (value - from) * eased;
      setDisplay(next);
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = value;
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    // Belt and braces: if the browser throttles frames (background tab, a
    // headless renderer), snap to the exact figure rather than trailing it.
    const settle = window.setTimeout(() => {
      fromRef.current = value;
      setDisplay(value);
    }, duration + 120);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.clearTimeout(settle);
      fromRef.current = value;
    };
  }, [value]);

  return display;
}

interface SliderProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}

const Slider: React.FC<SliderProps> = ({ label, hint, value, min, max, step, format, onChange }) => {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-ink">{label}</span>
        <span className="stat-figure text-sm text-accent">{format(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-accent
          [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2
          [&::-webkit-slider-thumb]:border-page [&::-webkit-slider-thumb]:bg-accent
          [&::-webkit-slider-thumb]:shadow-card [&::-webkit-slider-thumb]:transition-transform
          [&::-webkit-slider-thumb]:duration-300 hover:[&::-webkit-slider-thumb]:scale-110
          [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-page [&::-moz-range-thumb]:bg-accent"
        style={{ backgroundImage: `linear-gradient(to right, rgb(var(--t-accent)) ${pct}%, transparent ${pct}%)` }}
      />
      <span className="mt-2 block text-xs leading-relaxed text-ink-faint">{hint}</span>
    </label>
  );
};

const HiddenProfitEstimator: React.FC = () => {
  const [jobValue, setJobValue] = useState(DEFAULTS.jobValue);
  const [missedPerWeek, setMissedPerWeek] = useState(DEFAULTS.missedPerWeek);
  const [recoverRate, setRecoverRate] = useState(DEFAULTS.recoverRate);
  const [touched, setTouched] = useState(false);

  const annual = useMemo(
    () => Math.round(missedPerWeek * 52 * (recoverRate / 100) * jobValue),
    [jobValue, missedPerWeek, recoverRate]
  );
  const monthly = Math.round(annual / 12);
  const animatedAnnual = useCountUp(annual);
  const animatedMonthly = useCountUp(monthly);

  const update = <T,>(setter: (v: T) => void) => (value: T) => {
    setTouched(true);
    setter(value);
  };

  return (
    <div className="card relative overflow-hidden p-6 shadow-card sm:p-7">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

      <div className="flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-accent" />
        <p className="text-sm font-semibold text-ink">Hidden profit estimator</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Set the assumptions to match your business. The arithmetic is shown underneath, so you can check it.
      </p>

      <div className="mt-6 space-y-6">
        <Slider
          label="Average job value"
          hint="What a typical service call or replacement is worth to you."
          value={jobValue}
          min={150}
          max={12000}
          step={50}
          format={(v) => currency.format(v)}
          onChange={update(setJobValue)}
        />
        <Slider
          label="Requests that go unanswered or answered late"
          hint="Calls, form fills and texts that slip past your first response, per week."
          value={missedPerWeek}
          min={0}
          max={40}
          step={1}
          format={(v) => `${v} / week`}
          onChange={update(setMissedPerWeek)}
        />
        <Slider
          label="Share you could realistically win back"
          hint="Be conservative. Recovery is never 100%, since some customers shop elsewhere anyway."
          value={recoverRate}
          min={5}
          max={80}
          step={5}
          format={(v) => `${v}%`}
          onChange={update(setRecoverRate)}
        />
      </div>

      <div className="mt-7 rounded-xl border border-line bg-page p-5">
        <p className="text-sm text-ink-soft">Illustrative annual opportunity</p>
        <p className="stat-figure mt-1 text-[clamp(2rem,5vw,2.75rem)] leading-none text-ink">
          {currency.format(Math.round(animatedAnnual))}
        </p>
        <p className="mt-2 text-sm text-ink-faint">
          About {currency.format(Math.round(animatedMonthly))} a month, at the assumptions above.
        </p>

        <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-ink-faint">
          {missedPerWeek} requests a week × 52 weeks × {recoverRate}% recovered × {currency.format(jobValue)} ={' '}
          {currency.format(annual)} a year.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[22rem] text-xs leading-relaxed text-ink-faint">
          This is your estimate, not our promise. The Check-Up tests whether any of it is actually happening in
          your business.
        </p>
        {touched && (
          <button
            type="button"
            onClick={() => {
              setJobValue(DEFAULTS.jobValue);
              setMissedPerWeek(DEFAULTS.missedPerWeek);
              setRecoverRate(DEFAULTS.recoverRate);
              setTouched(false);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-faint transition-colors duration-300 hover:text-accent"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

export default HiddenProfitEstimator;
