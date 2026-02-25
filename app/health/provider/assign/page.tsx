import { prisma } from '@/lib/prisma'

export default async function AssignProgramPage() {
  const participants = await prisma.participant.findMany({
    where: { status: 'ACTIVE' },
    include: { programAssignments: true },
  })

  const htnModules = ['Understanding Blood Pressure', 'DASH Diet Basics', 'Reducing Sodium', 'Hibiscus Tea Protocol', 'Stress & BP Connection']
  const diabModules = ['Understanding Diabetes', 'Carb Pairing Strategies', 'Fiber & Blood Sugar', 'Portion Guidance', 'Reading Food Labels']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#0D2340]">Assign Program</h1>
        <p className="text-gray-500 mt-1">Assign tracks, meal plans, and education modules to participants</p>
      </div>

      {/* Quick assign form */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="font-black text-gray-900 mb-4">Assign Program to Participant</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Participant</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]">
              <option value="">Choose participant...</option>
              {participants.map((p) => (
                <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Program Track</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]">
              <option value="HYPERTENSION">Hypertension Track</option>
              <option value="DIABETES">Diabetes Track</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meal Plan Template</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]">
              <option value="htn_7day">7-Day Hypertension Plan</option>
              <option value="diabetes_7day">7-Day Diabetes Plan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Issue Produce Prescription</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0B7A75]">
              <option value="">Skip</option>
              <option value="25">$25 Prescription</option>
              <option value="50">$50 Prescription</option>
              <option value="75">$75 Prescription</option>
            </select>
          </div>
        </div>
        <button className="mt-4 px-6 py-2.5 rounded-xl text-sm font-bold text-white" style={{ backgroundColor: '#0B7A75' }}>
          Assign Program
        </button>
      </div>

      {/* Track descriptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
              ❤️
            </div>
            <div>
              <h3 className="font-black text-gray-900">Hypertension Track</h3>
              <div className="text-xs text-gray-400">12-week program</div>
            </div>
          </div>
          <div className="space-y-2">
            {htnModules.map((m, i) => (
              <div key={m} className="flex items-center gap-2 text-sm text-gray-700">
                <div className="w-5 h-5 rounded-full text-xs flex items-center justify-center text-white font-bold shrink-0"
                  style={{ backgroundColor: '#D94F3D' }}>
                  {i + 1}
                </div>
                {m}
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-[#FEF2F2] rounded-lg text-xs text-gray-600">
            <strong>Meal Plan:</strong> 7-Day DASH-aligned, culturally-appropriate, low sodium, hibiscus tea daily
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FEF9C3' }}>
              💛
            </div>
            <div>
              <h3 className="font-black text-gray-900">Diabetes Track</h3>
              <div className="text-xs text-gray-400">12-week program</div>
            </div>
          </div>
          <div className="space-y-2">
            {diabModules.map((m, i) => (
              <div key={m} className="flex items-center gap-2 text-sm text-gray-700">
                <div className="w-5 h-5 rounded-full text-xs flex items-center justify-center text-white font-bold shrink-0"
                  style={{ backgroundColor: '#F5A623' }}>
                  {i + 1}
                </div>
                {m}
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-[#FEFCE8] rounded-lg text-xs text-gray-600">
            <strong>Meal Plan:</strong> 7-Day blood sugar balanced, high fiber, low glycemic index, carb pairing emphasis
          </div>
        </div>
      </div>
    </div>
  )
}
