import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import { API_MODE } from '../../services/api.js'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { cx } from '../../utils/format.js'

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  return now
}

export default function Header({ onOpenSidebar }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const now = useClock()
  const { language, setLanguage, t } = useLanguage()

  const submit = (e) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/plants?q=${encodeURIComponent(q)}` : '/plants')
  }

  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })

  return (
    <header className="sticky top-0 z-30 border-b border-[#e4decb] bg-[#fbfaf5]/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="rounded-lg border border-[#d8d0bc] bg-white p-2 text-[#142c1f] transition-colors hover:bg-[#f0ece0] lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Search input matching reference */}
          <form onSubmit={submit} className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b6a5f]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full rounded-lg border border-[#e4decb] bg-[#f5f2e9] py-2 pl-10 pr-4 text-xs text-[#212b22] placeholder:text-[#6b6a5f] transition focus:border-[#2e6f40] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2e6f40]/15"
            />
          </form>
        </div>

        {/* Right: Live Pill, Date, Language Switch */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#b1d5ba] bg-[#eef6f0] px-3 py-1 text-[11px] font-semibold text-[#1c4628]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4b9663] opacity-75" />
              <span
                className={cx(
                  'relative inline-flex h-2 w-2 rounded-full',
                  API_MODE === 'live' ? 'bg-[#2e6f40]' : 'bg-[#c88a2b]',
                )}
              />
            </span>
            <span>{API_MODE === 'live' ? 'Live' : 'Demo'}</span>
          </div>

          <span className="hidden md:inline-block text-xs font-medium text-[#4f5147] tabular-nums">
            {dateStr}
          </span>

          {/* Bilingual EN / ಕನ್ನಡ switch */}
          <div className="flex items-center rounded-lg border border-[#d8d0bc] bg-[#f5f2e9] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={cx(
                'rounded-md px-2.5 py-1 font-semibold transition-all',
                language === 'en'
                  ? 'bg-[#142c1f] text-white shadow-sm keep-white'
                  : 'text-[#4f5147] hover:text-[#142118]',
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('kn')}
              className={cx(
                'rounded-md px-2.5 py-1 font-semibold transition-all',
                language === 'kn'
                  ? 'bg-[#142c1f] text-white shadow-sm keep-white'
                  : 'text-[#4f5147] hover:text-[#142118]',
              )}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
