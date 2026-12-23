import { useId } from 'react'
import { cx } from '../../utils/format.js'

/**
 * ENERVISION leaf-and-bolt emblem matching the reference concept.
 */
export default function Logo({ compact = false, darkBg = false, className = '' }) {
  const id = useId().replace(/:/g, '')
  const grad = `evleaf-${id}`

  return (
    <div className={cx('flex items-center gap-2.5', className)}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
        <svg viewBox="0 0 36 36" className="h-9 w-9" role="img" aria-label="ENERVISION">
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6eb863" />
              <stop offset="100%" stopColor="#2e6f40" />
            </linearGradient>
          </defs>
          <path
            d="M18 3C10.5 6.8 6 13 6 19.8 6 26.5 11.4 32 18 32s12-5.5 12-12.2C30 13 25.5 6.8 18 3Z"
            fill={`url(#${grad})`}
          />
          <path
            d="M19.8 9.2 12.6 19.2h4.8l-1.8 7.6 8.2-11.2h-4.8Z"
            fill="#f8d468"
          />
        </svg>
      </span>
      {!compact ? (
        <span className="min-w-0 leading-none">
          <span
            className={cx(
              'block font-display text-[17px] font-extrabold tracking-tight uppercase',
              darkBg ? 'text-white keep-white' : 'text-[#142c1f]',
            )}
          >
            ENERVISION
          </span>
          <span
            className={cx(
              'mt-0.5 block font-mono text-[9px] font-semibold uppercase tracking-[0.14em]',
              darkBg ? 'text-[#9ab8a3]' : 'text-[#6b6a5f]',
            )}
          >
            Karnataka Grid AI
          </span>
        </span>
      ) : null}
    </div>
  )
}
