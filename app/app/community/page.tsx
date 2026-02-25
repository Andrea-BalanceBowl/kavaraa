import { prisma } from '@/lib/prisma'

export default async function CommunityPage() {
  const challenges = await prisma.challenge.findMany()

  const feed = [
    { user: 'Keisha T.', avatar: 'K', text: 'Made the hibiscus zobo tea today. My BP cuff said 128/82 this morning!!! 🔥', time: '2h ago', likes: 24 },
    { user: 'Devon M.', avatar: 'D', text: 'Day 5 of the 7-Day Balanced Plate challenge. Jollof rice with a side of kachumbari hits different when you know it\'s good for you.', time: '4h ago', likes: 18 },
    { user: 'Amara J.', avatar: 'A', text: 'Finally made egusi soup from scratch. The cultural note on the app helped me understand why my grandma always made this. 🥹', time: '6h ago', likes: 41 },
    { user: 'Marcus W.', avatar: 'M', text: 'No soda 5 days in. Replaced with zobo tea + coconut water. Energy is actually better.', time: '1d ago', likes: 33 },
    { user: 'Zara H.', avatar: 'Z', text: 'Grocery list from the 7-day plan = $47. Fed a family of 4 for a week. This is wild.', time: '1d ago', likes: 56 },
  ]

  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Community</h1>
        <p className="text-gray-500 mt-1">We move different when we move together.</p>
      </div>

      {/* Active Challenges */}
      <div>
        <h2 className="font-bold text-gray-700 mb-3">Live Challenges</h2>
        <div className="space-y-3">
          {challenges.map((c, i) => {
            const emojis = ['🥗', '🚫🥤', '🌺']
            const colors = ['#F5671F', '#D94F3D', '#2D7A4F']
            const participants = [142, 89, 67]
            return (
              <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: colors[i] + '15' }}>
                    {emojis[i]}
                  </div>
                  <div className="flex-1">
                    <div className="font-black text-gray-900">{c.title}</div>
                    <div className="text-sm text-gray-500 mt-1">{c.description}</div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="text-xs text-gray-400">{participants[i]} people joined · {c.duration} days</div>
                      <button className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                        style={{ backgroundColor: colors[i] }}>
                        Check in ✓
                      </button>
                    </div>
                    {/* Progress bar */}
                    <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ backgroundColor: colors[i], width: `${[71, 42, 60][i]}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Feed */}
      <div>
        <h2 className="font-bold text-gray-700 mb-3">Community Feed</h2>
        <div className="space-y-3">
          {feed.map((post, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: ['#F5671F', '#2D7A4F', '#F5A623', '#D94F3D', '#0B7A75'][i] }}>
                  {post.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{post.user}</div>
                  <div className="text-xs text-gray-400">{post.time}</div>
                </div>
              </div>
              <p className="text-sm text-gray-700">{post.text}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                <button className="flex items-center gap-1 hover:text-[#F5671F]">❤️ {post.likes}</button>
                <button className="hover:text-gray-600">💬 Reply</button>
                <button className="hover:text-gray-600">↗️ Share</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
