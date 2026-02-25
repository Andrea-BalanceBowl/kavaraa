'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  { href: '/app/home', label: 'Home', icon: '🏠' },
  { href: '/app/recipes', label: 'Recipes', icon: '🍲' },
  { href: '/app/plans', label: 'Plans', icon: '📅' },
  { href: '/app/market', label: 'Market', icon: '🛍️' },
  { href: '/app/community', label: 'Community', icon: '🌍' },
]

export function ConsumerNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50">
      <div className="max-w-2xl mx-auto px-2 py-2 flex items-center justify-around">
        {tabs.map((tab) => {
          const active = pathname === tab.href || (tab.href !== '/app/home' && pathname.startsWith(tab.href))
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition text-xs font-medium ${
                active ? 'text-[#F5671F]' : 'text-gray-400'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              {tab.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
