import { Activity, CalendarDays, Sun, Wind, Zap } from 'lucide-react'
import { cx } from '../../utils/format.js'
import { formatDate, formatMU, formatNumber, formatPercent } from '../../utils/format.js'
import { PALETTE } from '../../utils/constants.js'
import { useCountUp } from '../../hooks/useCountUp.js'
import MiniSparkline from '../charts/MiniSparkline.jsx'

/**
 * Latest observed daily-generation strip: fleet MU/day, solar/wind split,
 * reporting coverage and a trailing daily generation trace. Daily only — the
 * API does not publish instantaneous MW.
 */
export default function EnergyPulse({
  totalMU = 0,
  solarMU = 0,
  windMU = 0,
  plantCount = 0,
  reportingPlants = 0,
  date,
  spark = [],
  className = '',
}) {
  const total = useCountUp(totalMU, { duration: 1200, decimals: 2 })
  const solar = useCountUp(solarMU, { duration: 1200, decimals: 2 })
  const wind = useCountUp(windMU, { duration: 1200, decimals: 2 })
  const denom = (solarMU || 0) + (windMU || 0) || 1
  const solarShare = ((solarMU || 0) / denom) * 100
  const coverage = plantCount ? Math.min(100, ((reportingPlants || 0) / plantCount) * 100) : null

  return (
    <div className={cx('relative overflow-hidden rounded-lg border border-slate-200 border-t-[3px] border-t-brand-500 bg-white p-4 shadow-sm sm:p-5', className)}>
      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
            <Activity className="h-3.5 w-3.5 text-brand-600" /> Karnataka daily generation pulse
          </p>
          <div className="mt-1.5 flex flex-wrap items-end gap-2">
            <span className="font-display text-3xl font-extrabold leading-none tabular-nums text-slate-900">{formatMU(total, 2)}</span>
            <span className="pb-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              latest observed day
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
            <CalendarDays className="h-3 w-3" />
            {date ? formatDate(date) : 'Date unavailable'}
            {coverage !== null ? ` · ${reportingPlants}/${plantCount} plants reporting (${formatPercent(coverage, 0)})` : ''}
          </p>
        </div>

        <div className="flex w-full max-w-[240px] flex-col gap-2 sm:w-auto">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-amber-200 bg-amber-50/70 px-2.5 py-1.5">
              <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-amber-700">
                <Sun className="h-3 w-3" /> Solar
              </p>
              <p className="mt-0.5 font-mono text-[11px] font-bold tabular-nums text-slate-900">
                {formatMU(solar, 2)}
              </p>
            </div>
            <div className="rounded-md border border-sky-200 bg-sky-50/70 px-2.5 py-1.5">
              <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-sky-700">
                <Wind className="h-3 w-3" /> Wind
              </p>
              <p className="mt-0.5 font-mono text-[11px] font-bold tabular-nums text-slate-900">
                {formatMU(wind, 2)}
              </p>
            </div>
          </div>
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <span style={{ width: `${solarShare}%`, background: PALETTE.solar }} />
            <span style={{ width: `${100 - solarShare}%`, background: PALETTE.wind }} />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-500">
            <span>Solar {formatPercent(solarShare, 0)}</span>
            <span>Wind {formatPercent(100 - solarShare, 0)}</span>
          </div>
        </div>
      </div>

      <div className="relative mt-3 flex items-end gap-3">
        <div className="min-w-0 flex-1">
          {spark.length ? (
            <MiniSparkline data={spark} dataKey="total" color={PALETTE.brand} height={34} />
          ) : (
            <p className="font-mono text-[10px] text-slate-500">No trailing daily series available.</p>
          )}
        </div>
        <span className="flex items-center gap-1 pb-1 font-mono text-[9px] font-semibold uppercase tracking-wide text-slate-500">
          <Zap className="h-3 w-3 text-brand-600" /> trailing 30 days
        </span>
      </div>
    </div>
  )
}
