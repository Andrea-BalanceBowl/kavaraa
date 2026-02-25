import { prisma } from '@/lib/prisma'
import { PayerCharts } from '@/components/health/PayerCharts'

export default async function PayerDashboard() {
  const participants = await prisma.participant.findMany({
    include: { metrics: true },
  })

  const active = participants.filter((p) => p.status === 'ACTIVE').length
  const completed = participants.filter((p) => p.status === 'COMPLETED').length
  const prescriptions = await prisma.producePrescription.findMany()
  const redeemed = prescriptions.filter((p) => p.redemptionStatus === 'REDEEMED').length

  const cohortData = JSON.parse(JSON.stringify(participants))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#0D2340]">Payer Dashboard</h1>
        <p className="text-gray-500 mt-1">CareFirst BlueCross BlueShield · Population Health View</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Covered Lives', value: participants.length, sub: 'In pilot', color: '#0D2340' },
          { label: 'Active Participants', value: active, sub: `${Math.round((active / participants.length) * 100)}% retention`, color: '#0B7A75' },
          { label: 'Rx Redemptions', value: redeemed, sub: `${Math.round((redeemed / prescriptions.length) * 100)}% rate`, color: '#00A878' },
          { label: 'Est. ER Avoidance', value: `$${(completed * 1200).toLocaleString()}`, sub: 'Proxy estimate', color: '#7C3AED' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm">
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm font-medium text-gray-700 mt-1">{s.label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      <PayerCharts participants={cohortData} />

      {/* Reporting */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h2 className="font-black text-gray-900 mb-4">Reports & Exports</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { label: 'Participant + Metrics CSV', desc: 'All participants with baseline/follow-up' },
            { label: 'Utilization Report CSV', desc: 'Meal plan downloads, prescriptions' },
            { label: 'Outcomes Summary', desc: 'BP and A1C aggregate outcomes' },
          ].map((r) => (
            <button key={r.label} className="text-left p-4 border border-gray-200 rounded-xl hover:border-[#0B7A75] transition">
              <div className="font-bold text-gray-900 text-sm">📄 {r.label}</div>
              <div className="text-xs text-gray-400 mt-1">{r.desc}</div>
              <div className="text-xs text-[#0B7A75] font-bold mt-2">Download →</div>
            </button>
          ))}
        </div>
      </div>

      {/* Cost proxy */}
      <div className="bg-[#0D2340] rounded-xl p-5 text-white">
        <div className="text-xs font-bold text-blue-300 uppercase mb-2">💡 Cost Proxy Model (POC Estimate)</div>
        <h3 className="text-lg font-black mb-3">Estimated Program ROI</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-2xl font-black text-[#00A878]">{completed}</div>
            <div className="text-xs text-blue-300">Completed participants</div>
          </div>
          <div>
            <div className="text-2xl font-black text-[#00A878]">~$1,200</div>
            <div className="text-xs text-blue-300">Estimated ER avoidance / person</div>
          </div>
          <div>
            <div className="text-2xl font-black text-[#00A878]">${(completed * 1200).toLocaleString()}</div>
            <div className="text-xs text-blue-300">Total proxy savings</div>
          </div>
        </div>
        <p className="text-xs text-blue-400 mt-3">* Proxy model based on hypertension/diabetes ER rates. Replace with actuarial model for production.</p>
      </div>
    </div>
  )
}
