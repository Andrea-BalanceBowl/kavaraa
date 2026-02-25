import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold tracking-tight">
          <span style={{ color: '#F5671F' }}>K</span>avaraa
        </div>
        <Link href="/login" className="text-sm text-gray-400 hover:text-white transition">
          Sign In →
        </Link>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16">
        <div className="inline-block bg-[#F5671F]/10 border border-[#F5671F]/30 rounded-full px-4 py-2 text-sm text-[#F5A623] mb-8">
          Prince George's County Food-as-Medicine Pilot
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-none">
          Food as Medicine.<br />
          <span style={{ color: '#F5671F' }}>Culture</span> as Fuel.
        </h1>
        
        <p className="text-lg text-gray-400 max-w-xl mb-12">
          Kavaraa connects culturally-rooted recipes, personalized nutrition, and community health outcomes in one platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/app/home"
            className="px-8 py-4 rounded-xl font-bold text-lg text-white"
            style={{ backgroundColor: '#F5671F' }}
          >
            🍲 Kavaraa Consumer App
          </Link>
          <Link
            href="/health"
            className="px-8 py-4 rounded-xl font-bold text-lg border border-white/20 text-white hover:bg-white/10 transition"
          >
            🏥 Kavaraa Health Portal
          </Link>
        </div>

        {/* Demo logins */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-3 text-xs text-gray-500">
          {[
            { role: 'Consumer', email: 'consumer@kavaraa.com', path: '/app/home' },
            { role: 'Provider', email: 'provider@kavaraa.com', path: '/health/provider' },
            { role: 'Payer', email: 'payer@kavaraa.com', path: '/health/payer' },
            { role: 'County Admin', email: 'county@kavaraa.com', path: '/health/county' },
            { role: 'Super Admin', email: 'admin@kavaraa.com', path: '/health/county' },
          ].map((d) => (
            <div key={d.role} className="bg-white/5 rounded-lg p-3 text-left">
              <div className="text-white font-medium mb-1">{d.role}</div>
              <div className="break-all">{d.email}</div>
              <div className="text-gray-600">Password123!</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
