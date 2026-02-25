import { prisma } from '@/lib/prisma'
import { parseJsonSafe } from '@/lib/utils'
import Link from 'next/link'

export default async function ProviderDashboard() {
  const participants = await prisma.participant.findMany({
    include: { metrics: true, programAssignments: true, producePrescriptions: true },
    orderBy: { enrolledAt: 'desc' },
  })

  const active = participants.filter((p) => p.status === 'ACTIVE')
  const prescriptions = await prisma.producePrescription.findMany()
  const pending = prescriptions.filter((p) => p.redemptionStatus === 'PENDING').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#0D2340]">Provider Dashboard</h1>
        <p className="text-gray-500 mt-1">Dr. Keisha Williams · PG County Community Health Clinic</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'My Participants', value: participants.length, color: '#0B7A75' },
          { label: 'Active', value: active.length, color: '#00A878' },
          { label: 'Rx Pending', value: pending, color: '#F5A623' },
          { label: 'Avg Engagement', value: `${Math.round(participants.reduce((a, p) => a + p.engagementScore, 0) / participants.length)}%`, color: '#0D2340' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm text-gray-600 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Add participant */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h2 className="font-black text-gray-900 mb-4">Add New Participant</h2>
        <div className="grid grid-cols-2 gap-3">
          <input placeholder="First Name" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]" />
          <input placeholder="Last Name" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]" />
          <input placeholder="Date of Birth" type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]" />
          <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]">
            <option value="">Select Condition(s)</option>
            <option value="HTN">Hypertension (HTN)</option>
            <option value="DIABETES">Diabetes</option>
            <option value="BOTH">HTN + Diabetes</option>
          </select>
          <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]">
            <option value="">Select Track</option>
            <option value="HYPERTENSION">Hypertension Track</option>
            <option value="DIABETES">Diabetes Track</option>
          </select>
          <input placeholder="ZIP Code" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]" />
        </div>
        <button className="mt-4 px-6 py-2.5 rounded-xl text-sm font-bold text-white" style={{ backgroundColor: '#0B7A75' }}>
          Enroll Participant
        </button>
      </div>

      {/* Participant list */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-black text-gray-900">My Participants</h2>
          <Link href="/health/county/participants" className="text-sm text-[#0B7A75] font-medium">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F0F4F8] text-gray-500 text-xs font-bold uppercase">
              <tr>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Track</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Rx Status</th>
                <th className="text-left px-4 py-2">Engagement</th>
                <th className="text-left px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {participants.slice(0, 10).map((p) => {
                const track = p.programAssignments[0]?.track
                const rx = p.producePrescriptions[p.producePrescriptions.length - 1]
                const rxColors: Record<string, string> = { PENDING: '#F5A623', REDEEMED: '#00A878', EXPIRED: '#DC2626' }

                return (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{p.firstName} {p.lastName}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: track === 'HYPERTENSION' ? '#FEE2E2' : '#FEF9C3',
                          color: track === 'HYPERTENSION' ? '#DC2626' : '#92400E',
                        }}>
                        {track === 'HYPERTENSION' ? 'HTN' : 'DM'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold ${p.status === 'ACTIVE' ? 'text-[#00A878]' : 'text-gray-400'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {rx && (
                        <span className="text-xs font-bold" style={{ color: rxColors[rx.redemptionStatus] }}>
                          {rx.redemptionStatus}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ backgroundColor: '#0B7A75', width: `${p.engagementScore}%` }} />
                        </div>
                        <span className="text-xs text-gray-500">{p.engagementScore}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-xs text-[#0B7A75] font-medium hover:underline">Log Metrics</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Program Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-black text-gray-900 mb-3">Hypertension Track Modules</h3>
          <div className="space-y-2">
            {['Understanding Blood Pressure', 'DASH Diet Basics', 'Reducing Sodium', 'Hibiscus Tea Protocol', 'Stress & BP Connection'].map((m, i) => (
              <div key={m} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: '#0B7A75' }}>
                  {i + 1}
                </div>
                {m}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-black text-gray-900 mb-3">Diabetes Track Modules</h3>
          <div className="space-y-2">
            {['Understanding Diabetes', 'Carb Pairing Strategies', 'Fiber & Blood Sugar', 'Portion Guidance', 'Reading Food Labels'].map((m, i) => (
              <div key={m} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: '#F5A623' }}>
                  {i + 1}
                </div>
                {m}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
