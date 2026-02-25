'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const DEMO_ACCOUNTS = [
  { role: 'Consumer', email: 'consumer@kavaraa.com', redirect: '/app/home' },
  { role: 'Provider', email: 'provider@kavaraa.com', redirect: '/health/provider' },
  { role: 'Payer', email: 'payer@kavaraa.com', redirect: '/health/payer' },
  { role: 'County Admin', email: 'county@kavaraa.com', redirect: '/health/county' },
]

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (res?.error) {
      setError('Invalid email or password.')
    } else {
      // Redirect based on role hint from email
      if (email.includes('consumer')) router.push('/app/home')
      else if (email.includes('provider')) router.push('/health/provider')
      else if (email.includes('payer')) router.push('/health/payer')
      else if (email.includes('county') || email.includes('admin')) router.push('/health/county')
      else router.push('/app/home')
    }
  }

  async function quickLogin(account: (typeof DEMO_ACCOUNTS)[0]) {
    setLoading(true)
    await signIn('credentials', { email: account.email, password: 'Password123!', redirect: false })
    setLoading(false)
    router.push(account.redirect)
  }

  return (
    <div className="min-h-screen bg-[#FBF5EE] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-black" style={{ color: '#F5671F' }}>Kavaraa</Link>
          <p className="text-gray-500 mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
              {error}
            </div>
          )}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F5671F]"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F5671F]"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-white transition disabled:opacity-60"
            style={{ backgroundColor: '#F5671F' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Quick login */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">Quick Demo Login</p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((a) => (
              <button
                key={a.role}
                onClick={() => quickLogin(a)}
                disabled={loading}
                className="text-left p-3 rounded-xl border border-gray-100 hover:border-[#F5671F]/40 hover:bg-[#FBF5EE] transition text-sm"
              >
                <div className="font-medium text-gray-800">{a.role}</div>
                <div className="text-gray-400 text-xs">{a.email}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
