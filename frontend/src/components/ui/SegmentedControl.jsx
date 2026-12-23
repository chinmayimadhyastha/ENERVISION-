import { cx } from '../../utils/format.js'

/**
 * Segmented control with emerald active pill matching reference (1D/3D/7D, 7D/30D/1Y).
 */
export default function SegmentedControl({ options = [], value, onChange, size = 'md', className = '', ariaLabel }) {
  const pad = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cx(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#e4decb] bg-[#f0ece0] p-1',
        className,
      )}
    >
      {options.map((o) => {
        const active = String(o.value) === String(value)
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(o.value)}
            className={cx(
              'inline-flex items-center gap-1.5 rounded-md font-semibold transition-all duration-150',
              pad,
              active
                ? 'bg-[#2e6f40] text-white shadow-sm keep-white'
                : 'text-[#4f5147] hover:bg-white/70 hover:text-[#142118]',
            )}
          >
            {o.icon ? <span className="shrink-0">{o.icon}</span> : null}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
