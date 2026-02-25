'use client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from 'recharts'

interface Metric { type: string; value: number; isBaseline: boolean }
interface Participant { id: string; status: string; engagementScore: number; metrics: Metric[] }

export function CountyCharts({ participants }: { participants: Participant[] }) {
  // Build BP trend data per participant (sampled)
  const bpData = participants.slice(0, 10).map((p, i) => {
    const baseline = p.metrics.find((m) => m.type === 'BP_SYSTOLIC' && m.isBaseline)
    const followup = p.metrics.find((m) => m.type === 'BP_SYSTOLIC' && !m.isBaseline)
    return {
      name: `P${i + 1}`,
      Baseline: baseline?.value ?? 0,
      'Follow-up': followup?.value ?? 0,
    }
  }).filter((d) => d.Baseline > 0)

  // Engagement distribution
  const engagementBuckets = [
    { range: '60-69', count: participants.filter((p) => p.engagementScore >= 60 && p.engagementScore < 70).length },
    { range: '70-79', count: participants.filter((p) => p.engagementScore >= 70 && p.engagementScore < 80).length },
    { range: '80-89', count: participants.filter((p) => p.engagementScore >= 80 && p.engagementScore < 90).length },
    { range: '90-100', count: participants.filter((p) => p.engagementScore >= 90).length },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-black text-gray-900 mb-4">BP: Baseline vs Follow-up (mmHg)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={bpData} barSize={12}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis domain={[100, 170]} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="Baseline" fill="#3D5166" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Follow-up" fill="#00A878" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-black text-gray-900 mb-4">Engagement Score Distribution</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={engagementBuckets}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="range" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#0B7A75" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
