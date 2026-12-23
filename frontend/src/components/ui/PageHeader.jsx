import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cx } from '../../utils/format.js'

/**
 * Clean cream page header matching the reference typography & spacing.
 */
export default function PageHeader({
  eyebrow,
  breadcrumb = [],
  title,
  description,
  badge,
  actions,
  meta,
  icon,
  className = '',
}) {
  return (
    <header className={cx('relative animate-fade-up pb-2', className)}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          {eyebrow || breadcrumb.length ? (
            <nav className="flex flex-wrap items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6b6a5f]">
              {eyebrow ? <span className="text-[#2e6f40]">{eyebrow}</span> : null}
              {eyebrow && breadcrumb.length ? <ChevronRight className="h-3 w-3 text-[#9c9583]" /> : null}
              {breadcrumb.map((b, i) => (
                <span key={`${b.label}-${i}`} className="inline-flex items-center gap-1">
                  {i > 0 ? <ChevronRight className="h-3 w-3 text-[#9c9583]" /> : null}
                  {b.to ? (
                    <Link to={b.to} className="transition-colors hover:text-[#142c1f]">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-[#4f5147]">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}

          <div className="mt-1 flex items-start gap-3">
            {icon ? (
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e4decb] bg-[#fbfaf5] text-[#2e6f40] shadow-sm">
                {icon}
              </span>
            ) : null}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#142118] sm:text-[26px]">
                  {title}
                </h1>
                {badge}
              </div>
              {description ? (
                <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[#6b6a5f]">{description}</p>
              ) : null}
            </div>
          </div>
        </div>

        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>

      {meta?.length ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-[#e4decb] bg-[#fbfaf5] px-4 py-2.5 shadow-sm">
          {meta.map((m, i) => (
            <div key={`${m.label}-${i}`} className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6b6a5f]">{m.label}</span>
              <span className="font-mono text-[11px] font-bold text-[#142118]">{m.value}</span>
              {i < meta.length - 1 ? <span className="ml-3 hidden h-3.5 w-px bg-[#d8d0bc] sm:block" /> : null}
            </div>
          ))}
        </div>
      ) : null}
    </header>
  )
}
