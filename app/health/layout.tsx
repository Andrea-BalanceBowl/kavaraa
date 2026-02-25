import Link from 'next/link'
import { ReactNode } from 'react'
import { HealthNav } from '@/components/health/HealthNav'

export default function HealthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F0F4F8] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0D2340] text-white flex-col hidden md:flex">
        <div className="p-6 border-b border-white/10">
          <div className="text-xl font-black text-white">Kavaraa <span style={{ color: '#00A878' }}>Health</span></div>
          <div className="text-xs text-blue-300 mt-1">Food-as-Medicine Portal</div>
        </div>
        <HealthNav />
        <div className="mt-auto p-6 border-t border-white/10">
          <div className="text-xs text-blue-300">PG County Pilot Program</div>
          <Link href="/app/home" className="text-xs text-blue-400 hover:text-white mt-1 block transition">
            ← Consumer App
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="md:hidden bg-[#0D2340] text-white px-4 py-3 flex items-center justify-between">
          <div className="font-black">Kavaraa <span style={{ color: '#00A878' }}>Health</span></div>
          <Link href="/login" className="text-xs text-blue-300">Sign Out</Link>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
