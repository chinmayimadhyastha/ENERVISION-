import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  BrainCircuit,
  Factory,
  Info,
  LayoutDashboard,
  LineChart,
  X,
} from 'lucide-react'
import { cx } from '../../utils/format.js'
import { API_MODE } from '../../services/api.js'
import { useLanguage } from '../../context/LanguageContext.jsx'
import Logo from './Logo.jsx'

export default function Sidebar({ open, onClose }) {
  const { t } = useLanguage()

  const navItems = [
    { to: '/', label: t('navOverview'), icon: LayoutDashboard, end: true },
    { to: '/plants', label: t('navPlants'), icon: Factory },
    { to: '/forecast', label: t('navForecast'), icon: LineChart },
    { to: '/analytics', label: t('navAnalytics'), icon: BarChart3 },
    { to: '/model-performance', label: t('navModels'), icon: BrainCircuit },
    { to: '/about', label: t('navAbout'), icon: Info },
  ]

  return (
    <>
      <div
        onClick={onClose}
        className={cx(
          'fixed inset-0 z-40 bg-[#0c1c13]/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden
      />

      <aside
        className={cx(
          'fixed inset-y-0 left-0 z-50 flex w-[232px] flex-col bg-[#142c1f] text-white transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-lg',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Top Brand */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <NavLink to="/" onClick={onClose}>
            <Logo darkBg />
          </NavLink>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#9ab8a3] transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="relative z-10 flex-1 overflow-y-auto px-3 py-5 space-y-1.5" aria-label="Sidebar navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  cx(
                    'group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-150 keep-white',
                    isActive
                      ? 'bg-[#2e6f40] text-white shadow-sm'
                      : 'text-[#c8d8cc] hover:bg-[#1e3f2d] hover:text-white',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cx(
                        'h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105',
                        isActive ? 'text-[#f8d468]' : 'text-[#8fb099] group-hover:text-white',
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom Status + Subtle Golden Wave Accent */}
        <div className="relative overflow-hidden border-t border-white/10 px-4 py-4">
          <svg
            viewBox="0 0 240 60"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full opacity-35"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 45 Q 70 15 150 38 T 240 24" fill="none" stroke="#c88a2b" strokeWidth="1.5" />
            <path d="M0 54 Q 90 28 170 46 T 240 34" fill="none" stroke="#e4be67" strokeWidth="1" opacity="0.6" />
          </svg>
          <div className="relative z-10 flex items-center justify-between text-[11px]">
            <span className="font-mono text-[#9ab8a3]">Karnataka Grid</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#d7eadc]">
              <span className={cx('h-1.5 w-1.5 rounded-full', API_MODE === 'live' ? 'bg-[#6eb863]' : 'bg-[#d9a43c]')} />
              {API_MODE === 'live' ? 'Live' : 'Demo'}
            </span>
          </div>
          <p className="relative z-10 mt-1 text-[10px] text-[#7c9b86]">37 Assets · MU/day Contract</p>
        </div>
      </aside>
    </>
  )
}
