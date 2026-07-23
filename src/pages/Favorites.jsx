import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

export default function Favorites({ products, favorites, onToggleFavorite }) {
  const favProducts = products.filter((p) => favorites.includes(p.id))

  if (favProducts.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl text-forest mb-2">Ou poko gen favori</h1>
        <p className="text-ink/60 mb-6">Klike ♥ sou yon pwodwi pou mete l isit la.</p>
        <Link to="/shop" className="underline">Ale nan boutik la</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl text-forest mb-6">Favori Ou Yo</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {favProducts.map((p) => (
          <ProductCard key={p.id} product={p} isFavorite={true} onToggleFavorite={onToggleFavorite} />
        ))}
      </div>
    </div>
  )
}
