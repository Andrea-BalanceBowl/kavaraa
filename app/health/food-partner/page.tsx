import { prisma } from '@/lib/prisma'

export default async function FoodPartnerPage() {
  const jollofBowl = await prisma.partner.findFirst({ where: { type: 'FOOD_PARTNER' } })
  const fulfillments = await prisma.fulfillment.findMany({
    include: { participant: true },
    orderBy: { orderDate: 'desc' },
  })

  const pending = fulfillments.filter((f) => f.status === 'PENDING').length
  const fulfilled = fulfillments.filter((f) => f.status === 'FULFILLED').length

  const menuItems = [
    { name: 'Jollof Bowl Classic', tags: ['bp-friendly', 'halal'], price: 12.99, description: 'Brown rice jollof with tomato stew and grilled chicken' },
    { name: 'Suya Protein Bowl', tags: ['high-protein', 'diabetes-friendly', 'halal'], price: 13.99, description: 'Grilled suya chicken over kachumbari and brown rice' },
    { name: 'Veggie Egusi Bowl', tags: ['vegan', 'high-fiber', 'bp-friendly'], price: 11.99, description: 'Egusi stew with spinach over brown rice — plant-based' },
    { name: 'Hibiscus Zobo Tea (16oz)', tags: ['bp-friendly', 'no-sugar'], price: 3.99, description: 'House-made hibiscus tea with ginger. No added sugar.' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#0D2340]">Food Partner Portal</h1>
        <p className="text-gray-500 mt-1">{jollofBowl?.name} · Partner View</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending Orders', value: pending, color: '#F5A623' },
          { label: 'Fulfilled', value: fulfilled, color: '#00A878' },
          { label: 'Total Orders', value: fulfillments.length, color: '#0D2340' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Orders */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-black text-gray-900">Program Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F0F4F8] text-gray-500 text-xs font-bold uppercase">
              <tr>
                <th className="text-left px-4 py-2">Participant</th>
                <th className="text-left px-4 py-2">Items</th>
                <th className="text-left px-4 py-2">Date</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {fulfillments.slice(0, 15).map((f) => {
                const items = JSON.parse(f.items) as Array<{ name: string; quantity: number }>
                return (
                  <tr key={f.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {f.participant.firstName} {f.participant.lastName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {new Date(f.orderDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-bold"
                        style={{ color: f.status === 'FULFILLED' ? '#00A878' : f.status === 'PENDING' ? '#F5A623' : '#DC2626' }}>
                        {f.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {f.status === 'PENDING' && (
                        <button className="text-xs font-bold text-white px-3 py-1.5 rounded-lg" style={{ backgroundColor: '#0B7A75' }}>
                          Mark Fulfilled
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Menu */}
      <div>
        <h2 className="font-black text-gray-900 mb-3">Our Program Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {menuItems.map((item) => (
            <div key={item.name} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-black text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-500 mt-1">{item.description}</div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>
                        {tag.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="font-black text-gray-900 shrink-0">${item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
