import { prisma } from '@/lib/prisma'
import { parseJsonSafe } from '@/lib/utils'
import Link from 'next/link'

export default async function CountyParticipants() {
  const participants = await prisma.participant.findMany({
    include: { metrics: true, programAssignments: true, provider: true },
    orderBy: { enrolledAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#0D2340]">All Participants</h1>
          <p className="text-gray-500 mt-1">{participants.length} enrolled in pilot</p>
        </div>
        <button className="px-4 py-2 rounded-xl text-sm font-bold text-white" style={{ backgroundColor: '#0B7A75' }}>
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F0F4F8] text-gray-600 font-bold">
              <tr>
                <th className="text-left px-4 py-3">Participant</th>
                <th className="text-left px-4 py-3">Track</th>
                <th className="text-left px-4 py-3">Provider</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Engagement</th>
                <th className="text-left px-4 py-3">BP Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {participants.map((p) => {
                const track = p.programAssignments[0]?.track ?? '--'
                const baselineBP = p.metrics.find((m) => m.type === 'BP_SYSTOLIC' && m.isBaseline)?.value
                const followupBP = p.metrics.find((m) => m.type === 'BP_SYSTOLIC' && !m.isBaseline)?.value
                const bpChange = baselineBP && followupBP ? followupBP - baselineBP : null

                const statusColor: Record<string, string> = {
                  ACTIVE: '#00A878', CHURNED: '#DC2626', COMPLETED: '#0B7A75',
                }

                return (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{p.firstName} {p.lastName}</div>
                      <div className="text-xs text-gray-400">{p.zipCode}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-bold px-2 py-1 rounded-full"
                        style={{
                          backgroundColor: track === 'HYPERTENSION' ? '#FEE2E2' : '#FEF9C3',
                          color: track === 'HYPERTENSION' ? '#DC2626' : '#92400E',
                        }}>
                        {track === 'HYPERTENSION' ? 'HTN' : track === 'DIABETES' ? 'DM' : '--'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.provider?.name ?? '--'}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-bold" style={{ color: statusColor[p.status] }}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0B7A75] rounded-full" style={{ width: `${p.engagementScore}%` }} />
                        </div>
                        <span className="text-xs text-gray-500">{p.engagementScore}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {bpChange !== null ? (
                        <span className={`text-xs font-bold ${bpChange < 0 ? 'text-[#00A878]' : 'text-red-500'}`}>
                          {bpChange > 0 ? '+' : ''}{bpChange.toFixed(0)} mmHg
                        </span>
                      ) : '--'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
