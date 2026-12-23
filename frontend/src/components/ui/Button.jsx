import { forwardRef } from 'react'
import { cx } from '../../utils/format.js'

const VARIANTS = {
  primary:
    'bg-[#2e6f40] text-white shadow-sm hover:bg-[#245933] focus-visible:ring-[#2e6f40]/40 active:scale-[0.98] keep-white',
  secondary:
    'bg-[#fbfaf5] text-[#212b22] border border-[#d8d0bc] hover:bg-[#f0ece0] focus-visible:ring-[#2e6f40]/30 shadow-sm active:scale-[0.98]',
  ghost: 'text-[#4f5147] hover:bg-[#f0ece0] hover:text-[#142118] focus-visible:ring-[#2e6f40]/30',
  outline:
    'bg-transparent text-[#2e6f40] border border-[#2e6f40] hover:bg-[#eef6f0] focus-visible:ring-[#2e6f40]/40',
  solar:
    'bg-[#d9822b] text-white shadow-sm hover:bg-[#c07122] focus-visible:ring-[#d9822b]/50 font-semibold keep-white',
  gold:
    'bg-[#c88a2b] text-white shadow-sm hover:bg-[#a66d1d] focus-visible:ring-[#c88a2b]/50 font-semibold keep-white',
  danger: 'bg-rose-600 text-white hover:bg-rose-500 focus-visible:ring-rose-400/50 keep-white',
  dark: 'bg-[#142c1f] text-white hover:bg-[#0c1c13] keep-white',
}

const SIZES = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-9 px-4 text-[13px] gap-2',
  lg: 'h-11 px-5 text-sm gap-2',
  icon: 'h-9 w-9 justify-center',
}

const Button = forwardRef(function Button(
  { variant = 'secondary', size = 'md', className = '', as: As = 'button', children, ...rest },
  ref,
) {
  return (
    <As
      ref={ref}
      className={cx(
        'inline-flex select-none items-center justify-center rounded-lg font-semibold tracking-tight',
        'outline-none transition-all duration-150 ease-in-out focus-visible:ring-2',
        'disabled:pointer-events-none disabled:opacity-50',
        VARIANTS[variant] || VARIANTS.secondary,
        SIZES[size] || SIZES.md,
        className,
      )}
      {...rest}
    >
      {children}
    </As>
  )
})

export default Button
