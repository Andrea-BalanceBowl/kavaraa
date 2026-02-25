import { prisma } from '@/lib/prisma'
import { parseJsonSafe } from '@/lib/utils'
import { CountyCharts } from '@/components/health/CountyCharts'

export default async function CountyDashboard() {
  const participants = await prisma.participant.findMany({
    include: { metrics: true, programAssignments: true },
  })

  const active = participants.filter((p) => p.status === 'ACTIVE').length
  const churned = participants.filter((p) => p.status === 'CHURNED').length
  const completed = participants.filter((p) => p.status === 'COMPLETED').length

  const htnCount = participants.filter((p) => parseJsonSafe<string[]>(p.conditions, []).includes('HTN')).length
  const diabCount = participants.filter((p) => parseJsonSafe<string[]>(p.conditions, []).includes('DIABETES')).length

  // Average BP change
  let bpReductions: number[] = []
  for (const p of participants) {
    const baseline = p.metrics.find((m) => m.type === 'BP_SYSTOLIC' && m.isBaseline)
    const followup = p.metrics.find((m) => m.type === 'BP_SYSTOLIC' && !m.isBaseline)
    if (baseline && followup) {
      bpReductions.push(baseline.value - followup.value)
    }
  }
  const avgBPReduction = bpReductions.length > 0
    ? (bpReductions.reduce((a, b) => a + b, 0) / bpReductions.length).toFixed(1)
    : '--'

  // Average A1C change
  let a1cReductions: number[] = []
  for (const p of participants) {
    const baseline = p.metrics.find((m) => m.type === 'A1C' && m.isBaseline)
    const followup = p.metrics.find((m) => m.type === 'A1C' && !m.isBaseline)
    if (baseline && followup) {
      a1cReductions.push(baseline.value - followup.value)
    }
  }
  const avgA1CReduction = a1cReductions.length > 0
    ? (a1cReductions.reduce((a, b) => a + b, 0) / a1cReductions.length).toFixed(2)
    : '--'

  const statCards = [
    { label: 'Total Enrolled', value: participants.length, color: '#0B7A75', change: '+8 this month' },
    { label: 'Active', value: active, color: '#00A878', change: `${Math.round((active / participants.length) * 100)}% retention` },
    { label: 'Completed', value: completed, color: '#0D2340', change: '' },
    { label: 'Churned', value: churned, color: '#DC2626', change: '' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#0D2340]">County Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Prince George's County · Food-as-Medicine Pilot</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm">
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm font-medium text-gray-700 mt-1">{s.label}</div>
            {s.change && <div className="text-xs text-gray-400 mt-1">{s.change}</div>}
          </div>
        ))}
      </div>

      {/* Outcomes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="text-xs font-bold text-gray-400 uppercase mb-1">Avg BP Reduction</div>
          <div className="text-3xl font-black text-[#00A878]">-{avgBPReduction} mmHg</div>
          <div className="text-xs text-gray-400 mt-1">Systolic, vs baseline</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="text-xs font-bold text-gray-400 uppercase mb-1">Avg A1C Reduction</div>
          <div className="text-3xl font-black text-[#00A878]">-{avgA1CReduction}</div>
          <div className="text-xs text-gray-400 mt-1">A1C points, vs baseline</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="text-xs font-bold text-gray-400 uppercase mb-1">Avg Engagement</div>
          <div className="text-3xl font-black text-[#0B7A75]">
            {Math.round(participants.reduce((a, p) => a + p.engagementScore, 0) / participants.length)}%
          </div>
          <div className="text-xs text-gray-400 mt-1">Score across participants</div>
        </div>
      </div>

      {/* Charts */}
      <CountyCharts participants={JSON.parse(JSON.stringify(participants))} />

      {/* Program breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-black text-gray-900 mb-4">Program Tracks</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Hypertension Track</span>
                <span className="font-bold">{htnCount}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0B7A75] rounded-full" style={{ width: `${(htnCount / participants.length) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Diabetes Track</span>
                <span className="font-bold">{diabCount}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#F5A623] rounded-full" style={{ width: `${(diabCount / participants.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-black text-gray-900 mb-4">Produce Prescriptions</h3>
          <div className="space-y-2">
            {[
              { label: 'Redeemed', count: 14, color: '#00A878' },
              { label: 'Pending', count: 4, color: '#F5A623' },
              { label: 'Expired', count: 2, color: '#DC2626' },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-gray-600">{s.label}</span>
                </div>
                <span className="font-bold">{s.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
