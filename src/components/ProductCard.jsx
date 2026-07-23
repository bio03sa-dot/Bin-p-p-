import { Link } from 'react-router-dom'

export default function ProductCard({ product, isFavorite, onToggleFavorite }) {
  const soldOut = (product.stock ?? 0) <= 0
  const discount = product.compareAt
    ? Math.round(100 - (product.price / product.compareAt) * 100)
    : null

  return (
    <div className="group relative bg-white/50 border border-line rounded-2xl overflow-hidden flex flex-col">
      <Link to={`/pwodwi/${product.id}`} className="relative block aspect-[4/5] bg-khaki/40 overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-forest/40 font-display text-xl">
            BON PÈPÈ
          </div>
        )}

        {discount ? (
          <span className="absolute top-2 left-2 bg-forest text-paper text-xs font-bold px-2 py-1 rounded">
            -{discount}%
          </span>
        ) : null}

        {soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-paper/40">
            <span className="stamp text-rust px-3 py-1 text-sm bg-paper/80">SOLD OUT</span>
          </div>
        )}
      </Link>

      <button
        onClick={() => onToggleFavorite(product.id)}
        aria-label={isFavorite ? 'Retire nan favori' : 'Ajoute nan favori'}
        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-paper/80 border border-line flex items-center justify-center hover:scale-110 transition-transform"
      >
        <span className={isFavorite ? 'text-rust' : 'text-ink/40'}>♥</span>
      </button>

      <div className="p-3 flex-1 flex flex-col gap-1">
        <span className="text-xs text-forest font-semibold uppercase tracking-wide">{product.category}</span>
        <Link to={`/pwodwi/${product.id}`} className="font-medium leading-snug hover:text-rust transition-colors">
          {product.name}
        </Link>
        <div className="mt-auto flex items-baseline gap-2 pt-1">
          {product.compareAt ? (
            <span className="text-ink/40 line-through text-sm">{product.compareAt} G</span>
          ) : null}
          <span className="font-bold">{product.price} G</span>
        </div>
      </div>
    </div>
  )
}
