import { cx } from '../../utils/format.js'

const ACCENTS = {
  brand: 'before:bg-[#2e6f40]',
  solar: 'before:bg-[#d9822b]',
  wind: 'before:bg-[#2c6e5b]',
  gold: 'before:bg-[#c88a2b]',
  violet: 'before:bg-violet-600',
  none: '',
}

/**
 * Warm ivory card surface with subtle border and smooth hover elevation.
 */
export default function Card({
  className = '',
  padded = false,
  hover = false,
  accent = 'none',
  glow = false,
  children,
  ...rest
}) {
  return (
    <div
      className={cx(
        'relative rounded-xl border border-[#e4decb] bg-[#fbfaf5] shadow-sm transition-all duration-200',
        accent !== 'none' &&
          cx(
            'before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:rounded-t-xl before:content-[""]',
            ACCENTS[accent] || ACCENTS.brand,
          ),
        padded && 'p-4 sm:p-5',
        hover && 'hover:-translate-y-0.5 hover:border-[#b1d5ba] hover:shadow-md',
        'overflow-hidden',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

const ICON_TONES = {
  brand: 'bg-[#eef6f0] text-[#2e6f40] ring-[#b1d5ba]',
  solar: 'bg-[#fdf6e7] text-[#c88a2b] ring-[#efd89f]',
  wind: 'bg-[#edf5f2] text-[#2c6e5b] ring-[#b6d6cb]',
  violet: 'bg-violet-50 text-violet-700 ring-violet-200',
  neutral: 'bg-[#f0ece0] text-[#353b31] ring-[#d8d0bc]',
}

export function CardHeader({ title, subtitle, icon, tone = 'brand', actions, className = '' }) {
  return (
    <div className={cx('flex items-start justify-between gap-3', className)}>
      <div className="flex min-w-0 items-start gap-3">
        {icon ? (
          <span
            className={cx(
              'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset',
              ICON_TONES[tone] || ICON_TONES.brand,
            )}
          >
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <h3 className="truncate font-display text-[15px] font-bold tracking-tight text-[#142118]">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-0.5 text-xs leading-relaxed text-[#6b6a5f]">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  )
}
