'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const sections = [
  {
    title: 'County Admin',
    links: [
      { href: '/health/county', label: 'Dashboard', icon: '📊' },
      { href: '/health/county/participants', label: 'Participants', icon: '👥' },
      { href: '/health/county/partners', label: 'Partners', icon: '🤝' },
    ],
  },
  {
    title: 'Provider',
    links: [
      { href: '/health/provider', label: 'My Patients', icon: '🏥' },
      { href: '/health/provider/assign', label: 'Assign Program', icon: '📋' },
    ],
  },
  {
    title: 'Payer / Insurance',
    links: [
      { href: '/health/payer', label: 'Cohort Dashboard', icon: '💼' },
    ],
  },
  {
    title: 'Food Partner',
    links: [
      { href: '/health/food-partner', label: 'Orders', icon: '🍲' },
    ],
  },
]

export function HealthNav() {
  const pathname = usePathname()
  return (
    <nav className="flex-1 p-4 space-y-6">
      {sections.map((section) => (
        <div key={section.title}>
          <div className="text-xs text-blue-400 font-bold uppercase tracking-widest mb-2">{section.title}</div>
          {section.links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition mb-1 ${
                  active ? 'bg-white/10 text-white font-medium' : 'text-blue-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.icon} {link.label}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
