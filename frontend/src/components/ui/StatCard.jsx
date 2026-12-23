import { cx } from '../../utils/format.js'
import { useCountUp } from '../../hooks/useCountUp.js'
import MiniSparkline from '../charts/MiniSparkline.jsx'
import { PALETTE } from '../../utils/constants.js'

const TONES = {
  brand: { icon: 'bg-[#eef6f0] text-[#2e6f40] ring-[#b1d5ba]', border: 'border-t-[#2e6f40]', bar: 'bg-[#2e6f40]' },
  solar: { icon: 'bg-[#fdf6e7] text-[#d9822b] ring-[#efd89f]', border: 'border-t-[#d9822b]', bar: 'bg-[#d9822b]' },
  wind: { icon: 'bg-[#edf5f2] text-[#2c6e5b] ring-[#b6d6cb]', border: 'border-t-[#2c6e5b]', bar: 'bg-[#2c6e5b]' },
  violet: { icon: 'bg-violet-50 text-violet-700 ring-violet-200', border: 'border-t-violet-600', bar: 'bg-violet-600' },
  emerald: { icon: 'bg-[#eef6f0] text-[#2e6f40] ring-[#b1d5ba]', border: 'border-t-[#2e6f40]', bar: 'bg-[#2e6f40]' },
  rose: { icon: 'bg-rose-50 text-rose-700 ring-rose-200', border: 'border-t-rose-600', bar: 'bg-rose-600' },
  neutral: { icon: 'bg-[#f0ece0] text-[#353b31] ring-[#d8d0bc]', border: 'border-t-[#9c9583]', bar: 'bg-[#6b6a5f]' },
}

const SPARK_COLORS = {
  brand: PALETTE.brand,
  solar: PALETTE.solar,
  wind: PALETTE.wind,
  violet: PALETTE.violet,
  emerald: PALETTE.success,
  rose: PALETTE.danger,
  neutral: PALETTE.tick,
}

/** Warm ivory KPI tile with animated count-up and subtle hover elevation. */
export default function StatCard({
  label,
  value,
  unit,
  icon,
  tone = 'brand',
  delta,
  deltaLabel = 'vs forecast',
  deltaSuffix = '%',
  hint,
  progress,
  progressTone,
  spark,
  decimals = 0,
  animate = true,
  badge,
  className = '',
  children,
}) {
  const t = TONES[tone] || TONES.brand
  const numeric = typeof value === 'number' && Number.isFinite(value)
  const animated = useCountUp(numeric ? value : 0, { decimals, enabled: animate && numeric })
  const shown = numeric ? (animate ? animated : value) : value

  const pct = typeof progress === 'number' ? Math.max(0, Math.min(100, progress)) : null
  const dNum = typeof delta === 'number' ? delta : null
  const dTone = dNum == null ? 'neutral' : dNum > 0 ? 'positive' : dNum < 0 ? 'negative' : 'neutral'

  return (
    <div
      className={cx(
        'relative overflow-hidden rounded-xl border border-[#e4decb] bg-[#fbfaf5] p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b1d5ba] hover:shadow-md',
        className,
      )}
    >
      <div className="relative flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold text-[#6b6a5f]">{label}</p>
        <div className="flex items-center gap-2">
          {badge}
          {icon ? (
            <span className={cx('flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-inset', t.icon)}>
              {icon}
            </span>
          ) : null}
        </div>
      </div>

      <div className="relative mt-2 flex items-end gap-1.5">
        <span className="font-display text-[26px] font-extrabold leading-none tabular-nums text-[#142118]">
          {typeof shown === 'number'
            ? shown.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
            : shown}
        </span>
        {unit ? <span className="pb-0.5 text-xs font-semibold text-[#6b6a5f]">{unit}</span> : null}
      </div>

      {spark && spark.length ? (
        <div className="relative mt-3">
          <MiniSparkline
            data={spark.map((v) => ({ value: typeof v === 'number' ? v : v.value }))}
            color={SPARK_COLORS[tone] || PALETTE.brand}
            height={30}
          />
        </div>
      ) : null}

      {pct != null ? (
        <div className="relative mt-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6e0d0]">
            <div
              className={cx(
                'h-full rounded-full transition-[width] duration-700 ease-smooth',
                progressTone ? progressTone : t.bar,
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      ) : null}

      {dNum != null || hint ? (
        <div className="relative mt-2 flex flex-wrap items-center gap-2 text-[11px]">
          {dNum != null ? (
            <span
              className={cx(
                'inline-flex items-center rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold',
                dTone === 'positive' && 'bg-[#eef6f0] text-[#1c4628]',
                dTone === 'negative' && 'bg-rose-50 text-rose-700',
                dTone === 'neutral' && 'bg-[#f0ece0] text-[#4f5147]',
              )}
            >
              {dNum > 0 ? `+${dNum}${deltaSuffix}` : `${dNum}${deltaSuffix}`} {deltaLabel}
            </span>
          ) : null}
          {hint ? <span className="text-[#6b6a5f]">{hint}</span> : null}
        </div>
      ) : null}

      {children ? <div className="relative mt-3">{children}</div> : null}
    </div>
  )
}
