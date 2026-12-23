import { Info } from 'lucide-react'
import { cx } from '../../utils/format.js'
import { isLiveBackend } from '../../utils/env.js'

export const RESEARCH_DEMO_LABEL = 'DEMO / ILLUSTRATIVE DATA — NOT FINAL RESEARCH RESULTS'
export const ASSET_DEMO_LABEL = 'DEMO ASSET · ILLUSTRATIVE METADATA'

/**
 * Consistent "this is placeholder data" banner.
 */
export default function DemoNotice({ label = 'DEMO / PLACEHOLDER', children, className = '', tone = 'amber', showInLive = false }) {
  if (!showInLive && isLiveBackend()) return null

  const tones = {
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    sky: 'border-sky-200 bg-sky-50 text-sky-900',
    brand: 'border-brand-200 bg-brand-50 text-brand-900',
    slate: 'border-slate-200 bg-slate-50 text-slate-800',
  }
  return (
    <div className={cx('flex items-start gap-3 rounded-md border px-3.5 py-2.5', tones[tone] || tones.amber, className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
      <div className="min-w-0 flex-1 text-xs leading-relaxed">
        <span className="mr-2 inline-block max-w-full break-words rounded border border-current/20 bg-white/70 px-1.5 py-0.5 align-middle font-mono text-[10px] font-bold uppercase tracking-wide">
          {label}
        </span>
        {children}
      </div>
    </div>
  )
}
