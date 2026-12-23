import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'
import Logo from './Logo.jsx'
import { API_MODE } from '../../services/api.js'

function Footer() {
  return (
    <footer className="mt-12 border-t border-[#244734] bg-[#142c1f] px-4 py-7 text-xs text-[#c8d8cc] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Logo compact darkBg />
          <div>
            <p className="font-display text-sm font-bold text-white keep-white">
              ENERVISION · Karnataka Renewable Energy Forecasting
            </p>
            <p className="text-[11px] text-[#9ab8a3]">
              Smarter forecasts. A greener tomorrow. Target: DailyGeneration_MU (MU/day).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-[#c8d8cc]">
          <Link to="/" className="hover:text-[#f8d468] transition-colors">Home</Link>
          <Link to="/plants" className="hover:text-[#f8d468] transition-colors">Plants</Link>
          <Link to="/forecast" className="hover:text-[#f8d468] transition-colors">Forecast</Link>
          <Link to="/analytics" className="hover:text-[#f8d468] transition-colors">Analytics</Link>
          <Link to="/model-performance" className="hover:text-[#f8d468] transition-colors">Models</Link>
          <Link to="/about" className="hover:text-[#f8d468] transition-colors">About</Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#d7eadc]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6eb863]" />
            {API_MODE === 'live' ? 'Live backend' : 'Offline cache'}
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#f5f2e9] text-[#212b22] font-sans antialiased">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-screen flex-col lg:pl-[232px]">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />

        <main
          id="main-content"
          key={location.pathname}
          className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 animate-fade-in"
        >
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  )
}
