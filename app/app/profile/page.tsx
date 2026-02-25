export default function ProfilePage() {
  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Profile</h1>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-white"
          style={{ backgroundColor: '#F5671F' }}>
          A
        </div>
        <div>
          <div className="font-black text-gray-900 text-lg">Amara Johnson</div>
          <div className="text-gray-500 text-sm">consumer@kavaraa.com</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[#F5671F] font-bold">🔥 7-day streak</span>
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h2 className="font-bold text-gray-900 mb-3">My Goals</h2>
        <div className="flex flex-wrap gap-2">
          {['Blood Pressure Support', 'Energy'].map((g) => (
            <span key={g} className="bg-[#FBF5EE] text-[#F5671F] text-sm px-3 py-1.5 rounded-full font-medium">
              {g}
            </span>
          ))}
        </div>
      </div>

      {/* Prefs */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h2 className="font-bold text-gray-900 mb-3">Preferences</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Dietary</span>
            <span className="font-medium">Halal</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Spice Level</span>
            <span className="font-medium">Medium 🌶️</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Budget</span>
            <span className="font-medium">Moderate 💰</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h2 className="font-bold text-gray-900 mb-3">Progress Log</h2>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Blood Pressure (last)</span>
              <span className="font-bold text-[#2D7A4F]">128/82</span>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Glucose (last)</span>
              <span className="font-bold text-[#2D7A4F]">98 mg/dL</span>
            </div>
          </div>
        </div>
        <button className="mt-3 w-full py-2 rounded-xl border-2 border-[#F5671F] text-[#F5671F] font-bold text-sm">
          Log Today's Numbers
        </button>
      </div>

      {/* Links */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {[
          { label: 'Edit Preferences', emoji: '⚙️' },
          { label: 'Notification Settings', emoji: '🔔' },
          { label: 'Kavaraa Health Portal', emoji: '🏥' },
          { label: 'Sign Out', emoji: '→' },
        ].map((item) => (
          <div key={item.label} className={`flex items-center justify-between px-4 py-4 border-b border-gray-50 last:border-0`}>
            <div className="flex items-center gap-3">
              <span>{item.emoji}</span>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </div>
            <span className="text-gray-400">›</span>
          </div>
        ))}
      </div>
    </div>
  )
}
