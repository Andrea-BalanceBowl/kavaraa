import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { parseJsonSafe } from '@/lib/utils'

export default async function HomePage() {
  const recipes = await prisma.recipe.findMany({ take: 3 })
  const challenges = await prisma.challenge.findMany()

  return (
    <div className="py-6 space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-black text-gray-900">Hey Amara 👋</h1>
        <p className="text-gray-500 mt-1">You're on a <span className="font-bold text-[#F5671F]">7-day streak</span> 🔥</p>
      </div>

      {/* Goals banner */}
      <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #F5671F, #D94F3D)' }}>
        <p className="text-sm font-medium opacity-80 mb-1">Today's Focus</p>
        <h2 className="text-xl font-black mb-3">Blood Pressure Support</h2>
        <div className="flex gap-2 flex-wrap">
          {['Low Sodium', 'Hibiscus Tea', 'Potassium Rich'].map((tag) => (
            <span key={tag} className="bg-white/20 rounded-full px-3 py-1 text-xs font-medium">{tag}</span>
          ))}
        </div>
      </div>

      {/* Featured recipe */}
      <div>
        <h2 className="text-lg font-black text-gray-900 mb-3">Featured Today</h2>
        {recipes[0] && (
          <Link href={`/app/recipes/${recipes[0].id}`}>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm recipe-card">
              <div className="h-40 bg-gradient-to-br from-[#F5671F] to-[#F5A623] flex items-center justify-center text-6xl">
                🍲
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-black text-gray-900">{recipes[0].title}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{recipes[0].description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[#F5671F] font-black">★ {recipes[0].flavorScore}</div>
                    <div className="text-xs text-gray-400">${recipes[0].costPerServing}/serving</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {parseJsonSafe<string[]>(recipes[0].tags, []).slice(0, 3).map((tag) => (
                    <span key={tag} className="bg-[#FBF5EE] text-[#F5671F] text-xs px-2 py-1 rounded-full font-medium capitalize">
                      {tag.replace(/-/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        )}
      </div>

      {/* Suggestions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-black text-gray-900">More Suggestions</h2>
          <Link href="/app/recipes" className="text-sm font-medium" style={{ color: '#F5671F' }}>See all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {recipes.slice(1).map((recipe) => (
            <Link key={recipe.id} href={`/app/recipes/${recipe.id}`}>
              <div className="bg-white rounded-xl p-3 shadow-sm recipe-card">
                <div className="h-20 bg-gradient-to-br from-[#F5A623] to-[#2D7A4F] rounded-lg flex items-center justify-center text-3xl mb-2">
                  🍳
                </div>
                <h3 className="font-bold text-gray-900 text-sm line-clamp-2">{recipe.title}</h3>
                <p className="text-xs text-gray-400 mt-1">{recipe.prepTime} min · ${recipe.costPerServing}/serv</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Active Challenges */}
      <div>
        <h2 className="text-lg font-black text-gray-900 mb-3">Active Challenges</h2>
        <div className="space-y-3">
          {challenges.slice(0, 2).map((c, i) => (
            <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                style={{ backgroundColor: i === 0 ? '#FBF5EE' : '#E8F5F0' }}>
                {i === 0 ? '🥗' : '💧'}
              </div>
              <div className="flex-1">
                <div className="font-bold text-gray-900 text-sm">{c.title}</div>
                <div className="text-xs text-gray-400">{c.duration} days</div>
              </div>
              <Link href="/app/community"
                className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                style={{ backgroundColor: '#F5671F' }}>
                Check in
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
