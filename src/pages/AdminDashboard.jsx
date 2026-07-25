import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../lib/seedData'
import { uploadProductImage } from '../lib/db'

const ORDER_STATUSES = [
  { value: 'annatant', label: 'Annatant' },
  { value: 'konfime', label: 'Konfime' },
  { value: 'ap_livre', label: 'Ap Livre' },
  { value: 'livre', label: 'Livre' },
  { value: 'anile', label: 'Anile' },
]

const emptyProduct = {
  id: '',
  name: '',
  category: CATEGORIES[0],
  price: '',
  compareAt: '',
  stock: '',
  images: [],
  description: '',
  featured: false,
}

export default function AdminDashboard({
  products,
  orders,
  settings,
  onSaveProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onDeleteOrder,
  onSaveSettings,
  onLogout,
}) {
  const navigate = useNavigate()
  const [tab, setTab] = useState('produits')
  const [editing, setEditing] = useState(null)
  const [settingsForm, setSettingsForm] = useState(settings)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  function startNew() {
    setEditing({ ...emptyProduct })
  }

  function startEdit(product) {
    setEditing({ ...product })
  }

  async function handleImageUpload(e) {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setUploading(true)
    try {
      const urls = await Promise.all(files.map((file) => uploadProductImage(file)))
      setEditing((p) => ({ ...p, images: [...(p.images || []), ...urls] }))
    } catch (err) {
      alert('Erè pandan upload foto a: ' + err.message)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  function handleRemoveImage(index) {
    setEditing((p) => ({ ...p, images: p.images.filter((_, i) => i !== index) }))
  }

  async function handleProductSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await onSaveProduct({
        ...editing,
        price: Number(editing.price) || 0,
        compareAt: editing.compareAt ? Number(editing.compareAt) : null,
        stock: Number(editing.stock) || 0,
      })
      setEditing(null)
    } catch (err) {
      alert('Erè pandan anrejistreman: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleLogout() {
    await onLogout()
    navigate('/admin')
  }

  async function handleSettingsSubmit(e) {
    e.preventDefault()
    await onSaveSettings(settingsForm)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl text-forest">Dashboard Admin</h1>
        <button onClick={handleLogout} className="text-sm underline">Dekonekte</button>
      </div>

      <div className="flex gap-2 mb-8">
        {[
          ['produits', 'Pwodwi'],
          ['komand', 'Kòmand'],
          ['paramet', 'Paramèt'],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 rounded-full text-sm border ${
              tab === key ? 'bg-forest text-paper border-forest' : 'border-line'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'produits' && (
        <div>
          <button
            onClick={startNew}
            className="mb-4 bg-rust text-paper font-semibold px-4 py-2 rounded-full text-sm hover:bg-rust-light"
          >
            + Ajoute Pwodwi
          </button>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-left border-b border-line text-ink/60">
                  <th className="py-2 pr-4">Non</th>
                  <th className="py-2 pr-4">Kategori</th>
                  <th className="py-2 pr-4">Pri</th>
                  <th className="py-2 pr-4">Stòk</th>
                  <th className="py-2 pr-4"></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-line/60">
                    <td className="py-2 pr-4">{p.name}</td>
                    <td className="py-2 pr-4">{p.category}</td>
                    <td className="py-2 pr-4">{p.price} G</td>
                    <td className="py-2 pr-4">
                      {p.stock <= 0 ? <span className="text-rust font-semibold">SOLD OUT</span> : p.stock}
                    </td>
                    <td className="py-2 pr-4 flex gap-3">
                      <button onClick={() => startEdit(p)} className="underline">Modifye</button>
                      <button onClick={() => onDeleteProduct(p.id)} className="text-rust underline">Efase</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editing && (
            <div className="fixed inset-0 bg-ink/40 flex items-center justify-center p-4 z-50" onClick={() => setEditing(null)}>
              <form
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleProductSubmit}
                className="bg-paper rounded-2xl p-6 max-w-md w-full flex flex-col gap-3 max-h-[85vh] overflow-y-auto"
              >
                <h2 className="font-display text-xl text-forest">{editing.id ? 'Modifye Pwodwi' : 'Nouvo Pwodwi'}</h2>
                <input
                  required
                  placeholder="Non pwodwi"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="border border-line rounded-lg px-3 py-2"
                />
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="border border-line rounded-lg px-3 py-2"
                >
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="flex gap-2">
                  <input
                    required
                    type="number"
                    placeholder="Pri (G)"
                    value={editing.price}
                    onChange={(e) => setEditing({ ...editing, price: e.target.value })}
                    className="border border-line rounded-lg px-3 py-2 flex-1"
                  />
                  <input
                    type="number"
                    placeholder="Ansyen pri (opsyonèl)"
                    value={editing.compareAt || ''}
                    onChange={(e) => setEditing({ ...editing, compareAt: e.target.value })}
                    className="border border-line rounded-lg px-3 py-2 flex-1"
                  />
                </div>
                <input
                  required
                  type="number"
                  placeholder="Kantite stòk"
                  value={editing.stock}
                  onChange={(e) => setEditing({ ...editing, stock: e.target.value })}
                  className="border border-line rounded-lg px-3 py-2"
                />
                <textarea
                  placeholder="Deskripsyon"
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="border border-line rounded-lg px-3 py-2 min-h-20"
                />
                <label className="text-sm text-ink/60">Foto pwodwi (ou ka chwazi plizyè)</label>
                <input type="file" accept="image/*" multiple onChange={handleImageUpload} disabled={uploading} />
                {uploading && <p className="text-xs text-ink/50">Ap voye foto yo...</p>}
                {editing.images?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {editing.images.map((img, i) => (
                      <div key={i} className="relative w-20 h-20">
                        <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(i)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-rust text-paper rounded-full text-xs flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  />
                  Mete nan "Pi Popilè Yo"
                </label>

                <div className="flex gap-3 mt-2">
                  <button type="submit" disabled={saving || uploading} className="flex-1 bg-forest text-paper font-semibold py-2 rounded-full disabled:opacity-60">
                    {saving ? 'Ap anrejistre...' : 'Anrejistre'}
                  </button>
                  <button type="button" onClick={() => setEditing(null)} className="flex-1 border border-line py-2 rounded-full">
                    Anile
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {tab === 'komand' && (
        <div className="overflow-x-auto">
          {orders.length === 0 ? (
            <p className="text-ink/60">Poko gen okenn kòmand.</p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-left border-b border-line text-ink/60">
                  <th className="py-2 pr-4">ID</th>
                  <th className="py-2 pr-4">Kliyan</th>
                  <th className="py-2 pr-4">Total</th>
                  <th className="py-2 pr-4">Metòd</th>
                  <th className="py-2 pr-4">Estati</th>
                  <th className="py-2 pr-4">Aksyon</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-line/60 align-top">
                    <td className="py-2 pr-4 font-mono text-xs">{o.id}</td>
                    <td className="py-2 pr-4">
                      <div>{o.customer.name}</div>
                      <div className="text-ink/50 text-xs">{o.customer.phone}</div>
                    </td>
                    <td className="py-2 pr-4">{o.total} G</td>
                    <td className="py-2 pr-4">{o.method}</td>
                    <td className="py-2 pr-4">
                      <select
                        value={o.status}
                        onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)}
                        className="border border-line rounded-lg px-2 py-1 text-xs"
                      >
                        {ORDER_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                    </td>
                    <td className="py-2 pr-4">
                      <button
                        onClick={() => {
                          if (confirm(`Efase kòmand sa a nèt? Sa pa gen retou.`)) onDeleteOrder(o.id)
                        }}
                        className="text-rust text-xs underline"
                      >
                        Efase
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'paramet' && (
        <div className="grid sm:grid-cols-2 gap-10 max-w-2xl">
          <form onSubmit={handleSettingsSubmit} className="flex flex-col gap-3">
            <h2 className="font-display text-lg text-forest">Kontak & Peman</h2>
            <label className="text-sm text-ink/60">Nimewo WhatsApp (ak kòd peyi, san +)</label>
            <input
              value={settingsForm.whatsapp}
              onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
              className="border border-line rounded-lg px-3 py-2"
            />
            <label className="text-sm text-ink/60">Imèl kontak</label>
            <input
              value={settingsForm.email}
              onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
              className="border border-line rounded-lg px-3 py-2"
            />
            <label className="text-sm text-ink/60">Nimewo MonCash</label>
            <input
              value={settingsForm.moncashNumber}
              onChange={(e) => setSettingsForm({ ...settingsForm, moncashNumber: e.target.value })}
              className="border border-line rounded-lg px-3 py-2"
            />
            <label className="text-sm text-ink/60">Nimewo NatCash</label>
            <input
              value={settingsForm.natcashNumber}
              onChange={(e) => setSettingsForm({ ...settingsForm, natcashNumber: e.target.value })}
              className="border border-line rounded-lg px-3 py-2"
            />
            <button className="bg-forest text-paper font-semibold py-2 rounded-full mt-2">Anrejistre</button>
          </form>

          <div className="flex flex-col gap-3">
            <h2 className="font-display text-lg text-forest">Kont Admin</h2>
            <p className="text-sm text-ink/60">
              Pou ajoute yon lòt admin oswa chanje modpas, ale nan Supabase Dashboard → Authentication → Users.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
