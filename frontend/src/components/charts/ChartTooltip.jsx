import { formatNumber } from '../../utils/format.js'

/**
 * Shared Recharts tooltip styled for warm Karnataka parchment surfaces.
 */
export default function ChartTooltip({
  active,
  payload,
  label,
  units = {},
  digits = 1,
  labelFormatter,
  hideZero = false,
  valueFormatter,
}) {
  if (!active || !payload || !payload.length) return null
  const rows = payload.filter((p) => {
    if (p.value === null || p.value === undefined) return false
    if (hideZero && Number(p.value) === 0) return false
    return true
  })
  if (!rows.length) return null

  return (
    <div className="pointer-events-none min-w-[160px] rounded-[4px] border border-[#c9bca6] bg-[#fbf9f5]/95 px-3 py-2 shadow-lg backdrop-blur">
      <p className="mb-1.5 border-b border-[#dfd6c5] pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6b5b4e]">
        {labelFormatter ? labelFormatter(label) : label}
      </p>
      <div className="space-y-1">
        {rows.map((p) => (
          <div key={p.dataKey} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-[#534439]">
              <span className="h-2 w-2 rounded-sm" style={{ background: p.color || p.stroke || p.fill }} />
              {p.name}
            </span>
            <span className="font-mono font-bold tabular-nums text-[#2c221b]">
              {valueFormatter
                ? valueFormatter(p.value, p)
                : formatNumber(p.value, digits)}
              {units[p.dataKey] ? <span className="ml-0.5 text-[#6b5b4e]">{units[p.dataKey]}</span> : null}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
