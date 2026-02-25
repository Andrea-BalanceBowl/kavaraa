import { prisma } from '@/lib/prisma'
import { parseJsonSafe } from '@/lib/utils'

export default async function PlansPage() {
  const plans = await prisma.mealPlan.findMany({ take: 5 })

  const templates = [
    { type: 'htn_7day', title: '7-Day Hypertension Support', emoji: '❤️', color: '#D94F3D' },
    { type: 'diabetes_7day', title: '7-Day Blood Sugar Balance', emoji: '💛', color: '#F5A623' },
    { type: 'general_7day', title: '7-Day Balanced Eating', emoji: '🌿', color: '#2D7A4F' },
  ]

  const plan = plans[0]
  const days = plan ? parseJsonSafe<Array<{ day: number; meals: Record<string, string> }>>(plan.days, []) : []

  const groceryList = [
    'Dried hibiscus flowers (2 cups)',
    'Fresh ginger (2 inches)',
    'Brown rice (3 cups)',
    'Red lentils (1.5 cups)',
    'Fresh spinach (2 bunches)',
    'Sweet potatoes (3 medium)',
    'Kale (1 bunch)',
    'Chicken breast (2 lbs)',
    'Canned crushed tomatoes (3 cans)',
    'Red bell peppers (3)',
    'Okra (2 cups)',
    'Garlic (1 head)',
    'Onions (4 medium)',
    'Olive oil',
    'Limes (3)',
  ]

  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Meal Plans</h1>
        <p className="text-gray-500 mt-1">Structured eating, your culture.</p>
      </div>

      {/* Templates */}
      <div>
        <h2 className="font-bold text-gray-700 mb-3">Plan Templates</h2>
        <div className="space-y-3">
          {templates.map((t) => (
            <div key={t.type} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: t.color + '20' }}>
                {t.emoji}
              </div>
              <div className="flex-1">
                <div className="font-bold text-gray-900">{t.title}</div>
                <div className="text-xs text-gray-400">7 days · Grocery list included</div>
              </div>
              <button className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                style={{ backgroundColor: t.color }}>
                Start
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Active plan */}
      {plan && (
        <div>
          <h2 className="font-bold text-gray-700 mb-3">Your Active Plan</h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 text-white" style={{ background: 'linear-gradient(135deg, #F5671F, #D94F3D)' }}>
              <div className="font-black text-lg">{plan.title}</div>
              <div className="text-sm opacity-80">7-day plan</div>
            </div>
            <div className="divide-y divide-gray-50">
              {days.map((d) => (
                <div key={d.day} className="px-4 py-3">
                  <div className="text-xs font-bold text-gray-400 uppercase mb-1">Day {d.day}</div>
                  <div className="space-y-1">
                    {Object.entries(d.meals).map(([meal, name]) => (
                      <div key={meal} className="flex gap-2 text-sm">
                        <span className="text-gray-400 capitalize w-20 shrink-0">{meal}</span>
                        <span className="text-gray-700 font-medium">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Grocery list */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-700">Grocery List</h2>
          <button className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
            style={{ backgroundColor: '#2D7A4F' }}>
            Export PDF
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {groceryList.map((item, i) => (
            <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i < groceryList.length - 1 ? 'border-b border-gray-50' : ''}`}>
              <div className="w-5 h-5 rounded border-2 border-gray-200 shrink-0" />
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
