import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { CATEGORIES } from '../lib/seedData'

export default function Shop({ products, favorites, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [category, setCategory] = useState('Tout')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = products
    if (category !== 'Tout') list = list.filter((p) => p.category === category)
    if (q) {
      const term = q.toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
      )
    }
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    return list
  }, [products, category, q, sort])

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl text-forest mb-1">Boutik</h1>
      <p className="text-ink/60 mb-6">{filtered.length} atik disponib</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {['Tout', ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
              category === c
                ? 'bg-forest text-paper border-forest'
                : 'border-line hover:border-forest'
            }`}
          >
            {c}
          </button>
        ))}

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="ml-auto border border-line rounded-full px-3 py-1.5 text-sm bg-white/60"
        >
          <option value="default">Klase pa: Default</option>
          <option value="price-asc">Pri: Pi ba dabò</option>
          <option value="price-desc">Pri: Pi wo dabò</option>
        </select>
      </div>

      {q && (
        <p className="text-sm text-ink/60 mb-4">
          Rezilta pou "<span className="font-medium">{q}</span>"{' '}
          <button className="underline ml-1" onClick={() => setSearchParams({})}>efase</button>
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-ink/50">
          Nou pa jwenn okenn atik ki koresponn. Eseye yon lòt rechèch oswa kategori.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              isFavorite={favorites.includes(p.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
