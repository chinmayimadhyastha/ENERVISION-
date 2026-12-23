import { useNavigate } from 'react-router-dom'
import { ArrowRight, BatteryCharging, Factory, Play, Sun, Wind } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { formatMU, formatPower } from '../../utils/format.js'

/**
 * ENERVISION Hero Banner matching the attached reference concept,
 * bound to real backend overview metrics.
 */
export default function PortalHero({ overview }) {
  const navigate = useNavigate()
  const { t } = useLanguage()

  const totalCap = overview?.totalCapacityMW ? formatPower(overview.totalCapacityMW, 0) : '—'
  const solarMU = overview?.solarGenerationMU != null ? formatMU(overview.solarGenerationMU, 2) : '—'
  const windMU = overview?.windGenerationMU != null ? formatMU(overview.windGenerationMU, 2) : '—'
  const plantCount = overview?.plantCount ?? '—'

  return (
    <section className="portal-hero relative overflow-hidden rounded-2xl border border-[#244734] bg-[#142c1f] text-white shadow-md animate-fade-up">
      {/* Golden-hour solar & wind photography backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: "url('/images/solar-field.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e2116]/95 via-[#142c1f]/80 to-[#142c1f]/45"
        aria-hidden="true"
      />

      <div className="relative z-10 px-6 py-8 sm:px-9 sm:py-10">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#f8d468]">
          KARNATAKA&rsquo;S RENEWABLE FUTURE
        </p>

        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px] keep-white">
          ENERVISION
        </h2>

        <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-[#eef6f0] sm:text-base">
          {t('heroSubtitle')}
        </p>
        <p className="mt-1 text-xs italic text-[#d8d0bc]">
          Smarter forecasts. A greener tomorrow.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/forecast')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2e6f40] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#38854d] active:scale-[0.98] keep-white"
          >
            <span>{t('exploreForecastsBtn')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/about')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-black/25 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-black/40 keep-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Learn More</span>
          </button>
        </div>

        {/* 4 Translucent Summary Tiles matching reference */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 backdrop-blur-md">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f8d468]/15 text-[#f8d468]">
              <BatteryCharging className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white tabular-nums keep-white">{totalCap}</p>
              <p className="text-[10px] text-[#c8d8cc]">Total Capacity</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 backdrop-blur-md">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#d9822b]/20 text-[#f8d468]">
              <Sun className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white tabular-nums keep-white">{solarMU}</p>
              <p className="text-[10px] text-[#c8d8cc]">Solar Latest Day</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 backdrop-blur-md">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2e6f40]/30 text-[#9ce0ad]">
              <Wind className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white tabular-nums keep-white">{windMU}</p>
              <p className="text-[10px] text-[#c8d8cc]">Wind Latest Day</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 backdrop-blur-md">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#c88a2b]/20 text-[#f8d468]">
              <Factory className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white tabular-nums keep-white">{plantCount}</p>
              <p className="text-[10px] text-[#c8d8cc]">Monitored Plants</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
