'use client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts'

interface Metric { type: string; value: number; isBaseline: boolean }
interface Participant { id: string; status: string; metrics: Metric[] }

export function PayerCharts({ participants }: { participants: Participant[] }) {
  const statusData = [
    { name: 'Active', value: participants.filter((p) => p.status === 'ACTIVE').length, color: '#00A878' },
    { name: 'Completed', value: participants.filter((p) => p.status === 'COMPLETED').length, color: '#0B7A75' },
    { name: 'Churned', value: participants.filter((p) => p.status === 'CHURNED').length, color: '#DC2626' },
  ]

  const a1cData = participants.slice(0, 10).map((p, i) => {
    const baseline = p.metrics.find((m) => m.type === 'A1C' && m.isBaseline)
    const followup = p.metrics.find((m) => m.type === 'A1C' && !m.isBaseline)
    return {
      name: `P${i + 1}`,
      Baseline: baseline ? parseFloat(baseline.value.toFixed(1)) : null,
      'Follow-up': followup ? parseFloat(followup.value.toFixed(1)) : null,
    }
  }).filter((d) => d.Baseline !== null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-black text-gray-900 mb-4">Cohort Status</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-black text-gray-900 mb-4">A1C: Baseline vs Follow-up</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={a1cData} barSize={10}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis domain={[6, 10]} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="Baseline" fill="#3D5166" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Follow-up" fill="#00A878" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
