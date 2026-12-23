import { cx } from '../../utils/format.js'
import { useCountUp } from '../../hooks/useCountUp.js'

const TONES = {
  brand: 'bg-brand-50 text-brand-600',
  solar: 'bg-amber-50 text-amber-600',
  wind: 'bg-sky-50 text-sky-600',
  violet: 'bg-violet-50 text-violet-600',
  rose: 'bg-rose-50 text-rose-600',
  emerald: 'bg-brand-50 text-brand-600',
  slate: 'bg-slate-100 text-slate-600',
  neutral: 'bg-slate-100 text-slate-600',
}

/** Labelled metric row, used inside detail panels and cards. */
export default function MetricCard({ label, value, unit, icon, tone = 'slate', hint, decimals = 0, className = '' }) {
  const numeric = typeof value === 'number' && Number.isFinite(value)
  const animated = useCountUp(numeric ? value : 0, { decimals })
  const shown = numeric
    ? Number(animated).toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : value

  return (
    <div
      className={cx(
        'flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-3',
        className,
      )}
    >
      {icon ? (
        <span className={cx('flex h-8 w-8 shrink-0 items-center justify-center rounded-md', TONES[tone] || TONES.slate)}>
          {icon}
        </span>
      ) : null}
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
        <p className="mt-0.5 truncate font-display text-[15px] font-bold tabular-nums text-slate-900">
          {shown}
          {unit ? <span className="ml-1 text-xs font-semibold text-slate-500">{unit}</span> : null}
        </p>
        {hint ? <p className="text-[11px] text-slate-500">{hint}</p> : null}
      </div>
    </div>
  )
}
