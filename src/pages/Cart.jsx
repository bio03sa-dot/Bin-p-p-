import { Link } from 'react-router-dom'

export default function Cart({ cart, products, onUpdateQty, onRemove }) {
  const items = cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) }))
    .filter((i) => i.product)

  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl text-forest mb-2">Panye a vid</h1>
        <p className="text-ink/60 mb-6">Ou poko ajoute anyen nan panye w.</p>
        <Link to="/shop" className="underline">Ale nan boutik la</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl text-forest mb-6">Panye</h1>
      <div className="flex flex-col gap-4">
        {items.map(({ product, qty }) => (
          <div key={product.id} className="flex items-center gap-4 border-b border-line pb-4">
            <div className="w-16 h-20 bg-khaki/40 rounded-lg shrink-0 flex items-center justify-center overflow-hidden">
              {product.images?.[0] ? (
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[10px] text-forest/40 font-display">BP</span>
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium">{product.name}</p>
              <p className="text-sm text-ink/60">{product.price} G</p>
            </div>
            <div className="flex items-center border border-line rounded-full">
              <button onClick={() => onUpdateQty(product.id, qty - 1)} className="w-8 h-8">−</button>
              <span className="w-6 text-center text-sm">{qty}</span>
              <button onClick={() => onUpdateQty(product.id, Math.min(product.stock, qty + 1))} className="w-8 h-8">+</button>
            </div>
            <p className="font-semibold w-20 text-right">{product.price * qty} G</p>
            <button onClick={() => onRemove(product.id)} className="text-ink/40 hover:text-rust text-sm">✕</button>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6 text-lg font-bold">
        <span>Total</span>
        <span>{total} G</span>
      </div>

      <Link
        to="/kase"
        className="block text-center mt-6 bg-forest text-paper font-semibold py-3 rounded-full hover:bg-forest-light transition-colors"
      >
        Ale nan Peman
      </Link>
    </div>
  )
}
