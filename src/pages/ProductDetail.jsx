import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'

export default function ProductDetail({ products, favorites, onToggleFavorite, onAddToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeImg, setActiveImg] = useState(0)

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-ink/60">Nou pa jwenn pwodwi sa a.</p>
        <button onClick={() => navigate('/shop')} className="mt-4 underline">Retounen nan boutik la</button>
      </div>
    )
  }

  const soldOut = (product.stock ?? 0) <= 0
  const isFav = favorites.includes(product.id)
  const images = product.images?.length ? product.images : []

  function handleAdd() {
    onAddToCart(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid sm:grid-cols-2 gap-10">
      <div>
        <div className="relative aspect-[4/5] bg-khaki/40 rounded-2xl overflow-hidden flex items-center justify-center">
          {images[activeImg] ? (
            <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="font-display text-2xl text-forest/40">BON PÈPÈ</span>
          )}
          {soldOut && (
            <div className="absolute inset-0 flex items-center justify-center bg-paper/40">
              <span className="stamp text-rust px-4 py-2 bg-paper/80">SOLD OUT</span>
            </div>
          )}
        </div>
        {images.length > 1 && (
          <div className="flex gap-2 mt-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                  activeImg === i ? 'border-forest' : 'border-line'
                }`}
              >
                <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <span className="text-xs text-forest font-semibold uppercase tracking-wide">{product.category}</span>
        <h1 className="font-display text-3xl text-ink mt-1">{product.name}</h1>

        <div className="flex items-baseline gap-3 mt-3">
          {product.compareAt ? (
            <span className="text-ink/40 line-through">{product.compareAt} G</span>
          ) : null}
          <span className="font-bold text-2xl">{product.price} G</span>
        </div>

        <p className="text-ink/70 mt-4 leading-relaxed">{product.description}</p>

        <p className="text-sm mt-4">
          {soldOut ? (
            <span className="text-rust font-semibold">Pa gen stòk kounye a</span>
          ) : (
            <span className="text-forest">{product.stock} disponib</span>
          )}
        </p>

        {!soldOut && (
          <div className="flex items-center gap-3 mt-5">
            <div className="flex items-center border border-line rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-9 h-9 flex items-center justify-center">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="w-9 h-9 flex items-center justify-center">+</button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 bg-forest text-paper font-semibold py-2.5 rounded-full hover:bg-forest-light transition-colors"
            >
              {added ? 'Ajoute! ✓' : 'Ajoute nan Panye'}
            </button>
          </div>
        )}

        <button
          onClick={() => onToggleFavorite(product.id)}
          className="mt-4 text-sm underline flex items-center gap-1"
        >
          <span className={isFav ? 'text-rust' : ''}>♥</span>
          {isFav ? 'Retire nan favori' : 'Ajoute nan favori'}
        </button>
      </div>
    </div>
  )
}
