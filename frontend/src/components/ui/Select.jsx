import { ChevronDown } from 'lucide-react'
import { cx } from '../../utils/format.js'

/** Accessible, styled native select with warm cream surface. */
export default function Select({
  label,
  hint,
  icon,
  className = '',
  selectClassName = '',
  options = [],
  children,
  ...rest
}) {
  return (
    <label className={cx('block', className)}>
      {label ? (
        <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6b6a5f]">
          {label}
        </span>
      ) : null}
      <span className="relative block">
        {icon ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6a5f]">{icon}</span>
        ) : null}
        <select
          className={cx(
            'w-full appearance-none bg-none rounded-lg border border-[#d8d0bc] bg-white py-2 pr-9 text-[13px] font-medium text-[#142118] shadow-sm',
            'outline-none transition focus:border-[#2e6f40] focus:ring-2 focus:ring-[#2e6f40]/20',
            icon ? 'pl-9' : 'pl-3',
            selectClassName,
          )}
          style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
          {...rest}
        >
          {options.length
            ? options.map((o) => (
                <option key={o.value} value={o.value} className="bg-white text-[#142118]">
                  {o.label}
                </option>
              ))
            : children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b6a5f]" />
      </span>
      {hint ? <span className="mt-1 block text-[11px] text-[#6b6a5f]">{hint}</span> : null}
    </label>
  )
}
