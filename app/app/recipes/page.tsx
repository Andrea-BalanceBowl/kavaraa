import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { parseJsonSafe } from '@/lib/utils'

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { tag?: string; search?: string }
}) {
  const recipes = await prisma.recipe.findMany()

  const filtered = recipes.filter((r) => {
    const tags = parseJsonSafe<string[]>(r.tags, [])
    if (searchParams.tag && !tags.includes(searchParams.tag)) return false
    if (searchParams.search && !r.title.toLowerCase().includes(searchParams.search.toLowerCase())) return false
    return true
  })

  const allTags = ['bp-friendly', 'diabetes-friendly', 'high-fiber', 'high-protein', 'vegan', 'halal', 'gluten-free']

  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Recipes</h1>
        <p className="text-gray-500 mt-1">Culture-rooted. Health-focused.</p>
      </div>

      {/* Search */}
      <form method="get">
        <input
          name="search"
          defaultValue={searchParams.search}
          placeholder="Search recipes..."
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F5671F]"
        />
      </form>

      {/* Tag filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Link href="/app/recipes"
          className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition ${
            !searchParams.tag ? 'text-white' : 'bg-white text-gray-500'
          }`}
          style={!searchParams.tag ? { backgroundColor: '#F5671F' } : {}}>
          All
        </Link>
        {allTags.map((tag) => (
          <Link key={tag} href={`/app/recipes?tag=${tag}`}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition capitalize ${
              searchParams.tag === tag ? 'text-white' : 'bg-white text-gray-500'
            }`}
            style={searchParams.tag === tag ? { backgroundColor: '#F5671F' } : {}}>
            {tag.replace(/-/g, ' ')}
          </Link>
        ))}
      </div>

      {/* Recipe grid */}
      <div className="space-y-4">
        {filtered.map((recipe) => {
          const tags = parseJsonSafe<string[]>(recipe.tags, [])
          return (
            <Link key={recipe.id} href={`/app/recipes/${recipe.id}`}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm recipe-card flex">
                <div className="w-24 h-24 bg-gradient-to-br from-[#F5671F] to-[#F5A623] flex items-center justify-center text-4xl shrink-0">
                  🍲
                </div>
                <div className="p-4 flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-black text-gray-900 text-sm">{recipe.title}</h3>
                    <span className="text-[#F5671F] font-bold text-sm shrink-0">★ {recipe.flavorScore}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{recipe.healthFocus}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span>⏱ {recipe.prepTime}min</span>
                    <span>💰 ${recipe.costPerServing}/serv</span>
                  </div>
                  <div className="flex gap-1 mt-2 flex-wrap">
                    {tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="bg-[#FBF5EE] text-[#F5671F] text-xs px-2 py-0.5 rounded-full capitalize">
                        {tag.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
