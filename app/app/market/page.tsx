export default function MarketPage() {
  const products = [
    { name: 'Hibiscus Zobo Tea Blend', price: 14.99, emoji: '🌺', tag: 'BP Support', desc: 'Organic dried hibiscus with ginger and clove.' },
    { name: 'West African Suya Spice Kit', price: 12.99, emoji: '🌶️', tag: 'Flavor Boost', desc: 'Authentic groundnut-based suya spice blend.' },
    { name: 'Egusi Ground Seeds (500g)', price: 9.99, emoji: '🌿', tag: 'Protein Rich', desc: 'Traditional West African melon seeds, cold-ground.' },
    { name: 'Berbere Spice Blend', price: 11.99, emoji: '🇪🇹', tag: 'Anti-Inflammatory', desc: 'Ethiopian berbere for lentils, vegetables, and more.' },
    { name: 'Cast Iron Dutch Oven', price: 49.99, emoji: '🫕', tag: 'Cookware', desc: 'Perfect for jollof rice, stews, and soups.' },
    { name: 'Mortar & Pestle Set', price: 29.99, emoji: '🪨', tag: 'Cookware', desc: 'Traditional heavy granite for grinding spices.' },
    { name: 'Teff Flour (2 lbs)', price: 8.99, emoji: '🌾', tag: 'Ancient Grain', desc: 'Ethiopian super-grain. High iron and fiber.' },
    { name: 'Palm Oil (Organic, 16oz)', price: 13.99, emoji: '🫙', tag: 'Cooking Oil', desc: 'Red palm oil for authentic West African flavor.' },
  ]

  const categories = ['All', 'Spices & Sauces', 'Cookware', 'Grains & Flours', 'Teas & Drinks']

  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Market</h1>
        <p className="text-gray-500 mt-1">Ingredients that make culture happen.</p>
      </div>

      {/* Banner */}
      <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #2D7A4F, #0B7A75)' }}>
        <p className="text-sm opacity-80">Free shipping on orders $40+</p>
        <h2 className="text-xl font-black">🌍 Cultural Kitchen Essentials</h2>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat, i) => (
          <button key={cat}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-medium ${i === 0 ? 'text-white' : 'bg-white text-gray-500'}`}
            style={i === 0 ? { backgroundColor: '#F5671F' } : {}}>
            {cat}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => (
          <div key={p.name} className="bg-white rounded-xl shadow-sm overflow-hidden recipe-card">
            <div className="h-20 bg-[#FBF5EE] flex items-center justify-center text-4xl">
              {p.emoji}
            </div>
            <div className="p-3">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: '#FBF5EE', color: '#F5671F' }}>
                {p.tag}
              </span>
              <h3 className="font-bold text-gray-900 text-sm mt-2 leading-tight">{p.name}</h3>
              <p className="text-xs text-gray-400 mt-1 line-clamp-2">{p.desc}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="font-black text-gray-900">${p.price}</span>
                <button className="text-xs font-bold px-2 py-1 rounded-lg text-white" style={{ backgroundColor: '#F5671F' }}>
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-center text-gray-400">
        Affiliate links. Kavaraa earns a small commission — no markup on prices.
      </p>
    </div>
  )
}
