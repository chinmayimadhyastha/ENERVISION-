import { cx } from '../../utils/format.js'

const TONES = {
  success: 'bg-[#eef6f0] text-[#1c4628] ring-[#b1d5ba]',
  warning: 'bg-[#fdf6e7] text-[#a66d1d] ring-[#efd89f]',
  danger: 'bg-rose-50 text-rose-800 ring-rose-200',
  info: 'bg-[#edf5f2] text-[#2c6e5b] ring-[#b6d6cb]',
  brand: 'bg-[#eef6f0] text-[#1c4628] ring-[#b1d5ba]',
  neutral: 'bg-[#f0ece0] text-[#353b31] ring-[#d8d0bc]',
  solar: 'bg-[#fdf6e7] text-[#a66d1d] ring-[#efd89f]',
  wind: 'bg-[#edf5f2] text-[#2c6e5b] ring-[#b6d6cb]',
  violet: 'bg-violet-50 text-violet-800 ring-violet-200',
  dark: 'bg-[#142c1f] text-white ring-[#0c1c13] keep-white',
}

const DOTS = {
  success: 'bg-[#2e6f40]',
  warning: 'bg-[#c88a2b]',
  danger: 'bg-rose-600',
  info: 'bg-[#2c6e5b]',
  brand: 'bg-[#2e6f40]',
  neutral: 'bg-[#6b6a5f]',
  solar: 'bg-[#d9822b]',
  wind: 'bg-[#2c6e5b]',
  violet: 'bg-violet-600',
  dark: 'bg-white',
}

const SIZES = {
  sm: 'px-2 py-0.5 text-[10px] gap-1',
  md: 'px-2.5 py-1 text-[11px] gap-1.5',
}

export default function Badge({
  tone = 'neutral',
  size = 'md',
  dot = false,
  pulse = false,
  icon,
  mono = false,
  className = '',
  children,
}) {
  const dotColor = DOTS[tone] || DOTS.neutral
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full font-semibold uppercase tracking-wide ring-1 ring-inset whitespace-nowrap',
        TONES[tone] || TONES.neutral,
        SIZES[size],
        mono && 'font-mono tracking-normal',
        className,
      )}
    >
      {dot ? (
        <span className={cx('relative flex h-1.5 w-1.5 shrink-0', pulse && 'animate-pulse-soft')}>
          <span className={cx('h-1.5 w-1.5 rounded-full', dotColor)} />
        </span>
      ) : null}
      {icon ? <span className="shrink-0">{icon}</span> : null}
      {children}
    </span>
  )
}
