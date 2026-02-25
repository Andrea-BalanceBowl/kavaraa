import { prisma } from '@/lib/prisma'

export default async function CountyPartners() {
  const partners = await prisma.partner.findMany()

  const typeColors: Record<string, { bg: string; text: string }> = {
    PROVIDER: { bg: '#DBEAFE', text: '#1D4ED8' },
    PAYER: { bg: '#F3E8FF', text: '#7C3AED' },
    FOOD_PARTNER: { bg: '#FEF3C7', text: '#B45309' },
    FARM: { bg: '#DCFCE7', text: '#15803D' },
    FOOD_HUB: { bg: '#DCFCE7', text: '#15803D' },
  }

  const typeEmojis: Record<string, string> = {
    PROVIDER: '🏥',
    PAYER: '💼',
    FOOD_PARTNER: '🍲',
    FARM: '🌾',
    FOOD_HUB: '🏪',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#0D2340]">Partners</h1>
        <p className="text-gray-500 mt-1">Providers, payers, and food partners in the pilot</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {partners.map((p) => {
          const colors = typeColors[p.type] ?? { bg: '#F3F4F6', text: '#374151' }
          return (
            <div key={p.id} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ backgroundColor: colors.bg }}>
                    {typeEmojis[p.type] ?? '🏢'}
                  </div>
                  <div>
                    <div className="font-black text-gray-900">{p.name}</div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full mt-1 inline-block"
                      style={{ backgroundColor: colors.bg, color: colors.text }}>
                      {p.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
              {p.address && <div className="text-xs text-gray-500 mt-3">📍 {p.address}</div>}
              {p.email && <div className="text-xs text-gray-500 mt-1">✉️ {p.email}</div>}
              {p.phone && <div className="text-xs text-gray-500 mt-1">📞 {p.phone}</div>}
              {p.notes && <div className="text-xs text-gray-400 mt-2 italic">{p.notes}</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
