import Link from 'next/link'
import { ReactNode } from 'react'
import { ConsumerNav } from '@/components/consumer/ConsumerNav'

export default function ConsumerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF5EE' }}>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/app/home" className="text-xl font-black" style={{ color: '#F5671F' }}>
            Kavaraa
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/health" className="text-xs text-gray-400 hover:text-gray-600 transition">
              Health Portal →
            </Link>
            <Link href="/app/profile" className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ backgroundColor: '#F5671F' }}>
              A
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 pb-24">
        {children}
      </main>

      {/* Bottom nav */}
      <ConsumerNav />
    </div>
  )
}
