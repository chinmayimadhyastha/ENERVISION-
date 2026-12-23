import { cx } from '../../utils/format.js'
import Badge from './Badge.jsx'

/** Section heading with subtle forest-green or muted-gold accent bar. */
export default function SectionTitle({
  title,
  description,
  eyebrow,
  highlight,
  badge,
  tone = 'brand',
  actions,
  centered = false,
  className = '',
}) {
  const bar =
    tone === 'solar'
      ? 'bg-[#d9822b]'
      : tone === 'wind'
        ? 'bg-[#2c6e5b]'
        : tone === 'gold'
          ? 'bg-[#c88a2b]'
          : 'bg-[#2e6f40]'

  if (centered) {
    return (
      <div className={cx('mx-auto max-w-2xl text-center', className)}>
        {highlight ? (
          <p className="font-display text-2xl font-extrabold text-[#2e6f40] sm:text-3xl">{highlight}</p>
        ) : eyebrow ? (
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2e6f40]">{eyebrow}</p>
        ) : null}
        <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-[#142118] sm:text-2xl">
          {title}
        </h2>
        <div className={cx('mx-auto mt-2.5 h-[3px] w-12 rounded-full', bar)} />
        {description ? (
          <p className="mt-2.5 text-xs leading-relaxed text-[#6b6a5f] sm:text-[13px]">{description}</p>
        ) : null}
      </div>
    )
  }

  return (
    <div className={cx('flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div>
        {eyebrow ? (
          <p className="mb-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2e6f40]">{eyebrow}</p>
        ) : null}
        <div className="flex items-center gap-2.5">
          <span className={cx('h-5 w-1 rounded-full', bar)} />
          <h2 className="font-display text-lg font-bold tracking-tight text-[#142118]">{title}</h2>
          {badge ? (
            <Badge tone="neutral" size="sm">
              {badge}
            </Badge>
          ) : null}
        </div>
        {description ? (
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[#6b6a5f]">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  )
}
