import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { parseJsonSafe } from '@/lib/utils'

export default async function RecipeDetailPage({ params }: { params: { id: string } }) {
  const recipe = await prisma.recipe.findUnique({ where: { id: params.id } })
  if (!recipe) notFound()

  const ingredients = parseJsonSafe<string[]>(recipe.ingredients, [])
  const steps = parseJsonSafe<string[]>(recipe.steps, [])
  const tags = parseJsonSafe<string[]>(recipe.tags, [])

  return (
    <div className="pb-8">
      {/* Hero */}
      <div className="h-56 bg-gradient-to-br from-[#F5671F] to-[#D94F3D] flex items-center justify-center text-8xl -mx-4 relative">
        🍲
        <Link href="/app/recipes" className="absolute top-4 left-4 w-8 h-8 bg-black/20 rounded-full flex items-center justify-center text-white text-sm">
          ←
        </Link>
      </div>

      <div className="pt-6 space-y-6">
        {/* Title + stats */}
        <div>
          <div className="flex flex-wrap gap-1 mb-3">
            {tags.map((tag) => (
              <span key={tag} className="bg-[#FBF5EE] text-[#F5671F] text-xs px-2 py-1 rounded-full font-medium capitalize">
                {tag.replace(/-/g, ' ')}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-black text-gray-900">{recipe.title}</h1>
          <p className="text-gray-500 mt-2">{recipe.description}</p>
          
          <div className="flex gap-4 mt-4 text-sm">
            <div className="bg-white rounded-xl p-3 flex-1 text-center shadow-sm">
              <div className="font-black text-[#F5671F]">★ {recipe.flavorScore}</div>
              <div className="text-gray-400 text-xs">Flavor Score</div>
            </div>
            <div className="bg-white rounded-xl p-3 flex-1 text-center shadow-sm">
              <div className="font-black text-gray-900">${recipe.costPerServing}</div>
              <div className="text-gray-400 text-xs">Per Serving</div>
            </div>
            <div className="bg-white rounded-xl p-3 flex-1 text-center shadow-sm">
              <div className="font-black text-gray-900">{recipe.prepTime}m</div>
              <div className="text-gray-400 text-xs">Prep Time</div>
            </div>
            <div className="bg-white rounded-xl p-3 flex-1 text-center shadow-sm">
              <div className="font-black text-gray-900">{recipe.servings}</div>
              <div className="text-gray-400 text-xs">Servings</div>
            </div>
          </div>
        </div>

        {/* Health note */}
        <div className="bg-[#E8F5F0] rounded-xl p-4">
          <div className="text-xs font-bold text-[#2D7A4F] uppercase tracking-wide mb-1">Health Focus</div>
          <p className="text-sm text-gray-700">{recipe.healthFocus}</p>
        </div>

        {/* Cultural note */}
        <div className="bg-[#FBF5EE] border border-[#F5671F]/20 rounded-xl p-4">
          <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: '#F5671F' }}>Cultural Note</div>
          <p className="text-sm text-gray-700">{recipe.culturalNote}</p>
        </div>

        {/* Ingredients */}
        <div>
          <h2 className="font-black text-gray-900 text-lg mb-3">Ingredients</h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {ingredients.map((ing, i) => (
              <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i < ingredients.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#F5671F' }} />
                <span className="text-sm text-gray-700">{ing}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div>
          <h2 className="font-black text-gray-900 text-lg mb-3">Steps</h2>
          <div className="space-y-3">
            {steps.map((step, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm flex gap-4">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-black text-white shrink-0"
                  style={{ backgroundColor: '#F5671F' }}>
                  {i + 1}
                </div>
                <p className="text-sm text-gray-700 pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Add to plan button */}
        <Link href="/app/plans"
          className="block w-full py-4 rounded-xl font-black text-center text-white text-lg"
          style={{ backgroundColor: '#F5671F' }}>
          Add to My Plan 📅
        </Link>
      </div>
    </div>
  )
}
