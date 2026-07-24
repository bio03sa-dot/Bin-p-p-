import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const METHODS = [
  { id: 'moncash', label: 'MonCash' },
  { id: 'natcash', label: 'NatCash' },
  { id: 'cod', label: 'Peye Lè Ou Resevwa (Cash on Delivery)' },
]

export default function Checkout({ cart, products, settings, onPlaceOrder }) {
  const navigate = useNavigate()
  const items = cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) }))
    .filter((i) => i.product)
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)

  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [method, setMethod] = useState('cod')
  const [placedOrder, setPlacedOrder] = useState(null)

  if (items.length === 0 && !placedOrder) {
    navigate('/shop')
    return null
  }

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  const [placing, setPlacing] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitError('')
    setPlacing(true)
    try {
      const order = await onPlaceOrder({
        customer: form,
        method,
        items: items.map(({ product, qty }) => ({ id: product.id, name: product.name, price: product.price, qty })),
        total,
      })
      setPlacedOrder(order)
    } catch (err) {
      setSubmitError(err.message || 'Erè pandan n ap anrejistre kòmand la.')
    } finally {
      setPlacing(false)
    }
  }

  if (placedOrder) {
    const summary = placedOrder.items.map((i) => `${i.qty}x ${i.name}`).join(', ')
    const message = `Bonjou Bon Pèpè! Mwen fèk pase yon kòmand.\nRefereans: ${placedOrder.id}\nAtik: ${summary}\nTotal: ${placedOrder.total} G\nMetòd peman: ${placedOrder.method}\nNon: ${placedOrder.customer.name}\nAdrès: ${placedOrder.customer.address}`
    const waLink = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`
    const mailLink = `mailto:${settings.email}?subject=${encodeURIComponent('Nouvo Kòmand ' + placedOrder.id)}&body=${encodeURIComponent(message)}`

    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <span className="stamp inline-block text-forest px-4 py-2 bg-paper mb-4">MÈSI!</span>
        <h1 className="font-display text-2xl text-forest mb-2">Kòmand ou an anrejistre</h1>
        <p className="text-ink/70 mb-1">Nimewo kòmand: <span className="font-mono">{placedOrder.id}</span></p>
        <p className="text-ink/70 mb-6">Total: <span className="font-semibold">{placedOrder.total} G</span></p>

        {placedOrder.method === 'moncash' && (
          <p className="text-sm bg-white/60 border border-line rounded-xl p-4 mb-4">
            Voye <span className="font-semibold">{placedOrder.total} G</span> sou MonCash nan nimewo{' '}
            <span className="font-mono">{settings.moncashNumber}</span>, epi konfime pi ba a.
          </p>
        )}
        {placedOrder.method === 'natcash' && (
          <p className="text-sm bg-white/60 border border-line rounded-xl p-4 mb-4">
            Voye <span className="font-semibold">{placedOrder.total} G</span> sou NatCash nan nimewo{' '}
            <span className="font-mono">{settings.natcashNumber}</span>, epi konfime pi ba a.
          </p>
        )}
        {placedOrder.method === 'cod' && (
          <p className="text-sm bg-white/60 border border-line rounded-xl p-4 mb-4">
            W ap peye lè w resevwa kòmand lan. Konfime li pi ba a pou nou ka pare l pou ou.
          </p>
        )}

        <p className="text-sm text-ink/60 mb-4">Konfime kòmand ou an pou nou ka kòmanse trete l:</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="bg-forest text-paper font-semibold py-2.5 px-6 rounded-full hover:bg-forest-light transition-colors"
          >
            Konfime sou WhatsApp
          </a>
          <a
            href={mailLink}
            className="border border-forest text-forest font-semibold py-2.5 px-6 rounded-full hover:bg-forest hover:text-paper transition-colors"
          >
            Konfime pa Imèl
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 grid sm:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h1 className="font-display text-2xl text-forest mb-2">Enfòmasyon Livrezon</h1>
        <input
          required
          placeholder="Non konplè"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          className="border border-line rounded-lg px-4 py-2.5 bg-white/60"
        />
        <input
          required
          placeholder="Nimewo telefòn"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
          className="border border-line rounded-lg px-4 py-2.5 bg-white/60"
        />
        <textarea
          required
          placeholder="Adrès livrezon"
          value={form.address}
          onChange={(e) => update('address', e.target.value)}
          className="border border-line rounded-lg px-4 py-2.5 bg-white/60 min-h-24"
        />

        <h2 className="font-display text-lg text-forest mt-4">Metòd Peman</h2>
        <div className="flex flex-col gap-2">
          {METHODS.map((m) => (
            <label
              key={m.id}
              className={`border rounded-lg px-4 py-2.5 cursor-pointer flex items-center gap-3 ${
                method === m.id ? 'border-forest bg-forest/5' : 'border-line'
              }`}
            >
              <input
                type="radio"
                name="method"
                checked={method === m.id}
                onChange={() => setMethod(m.id)}
              />
              {m.label}
            </label>
          ))}
        </div>

        {submitError && <p className="text-rust text-sm">{submitError}</p>}
        <button
          type="submit"
          disabled={placing}
          className="mt-4 bg-rust text-paper font-semibold py-3 rounded-full hover:bg-rust-light transition-colors disabled:opacity-60"
        >
          {placing ? 'Ap anrejistre...' : `Konfime Kòmand — ${total} G`}
        </button>
      </form>

      <div>
        <h2 className="font-display text-lg text-forest mb-3">Rezime</h2>
        <div className="flex flex-col gap-2 text-sm">
          {items.map(({ product, qty }) => (
            <div key={product.id} className="flex justify-between">
              <span>{qty}x {product.name}</span>
              <span>{product.price * qty} G</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-bold border-t border-line mt-3 pt-3">
          <span>Total</span>
          <span>{total} G</span>
        </div>
      </div>
    </div>
  )
}
