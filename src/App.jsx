import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Favorites from './pages/Favorites'
import Checkout from './pages/Checkout'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import * as db from './lib/db'
import * as localStore from './lib/localStore'

export default function App() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [cart, setCart] = useState(() => localStore.getCart())
  const [favorites, setFavorites] = useState(() => localStore.getFavorites())

  const [session, setSession] = useState(null)
  const admin = !!session

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const [p, s, sess] = await Promise.all([db.getProducts(), db.getSettings(), db.getAdminSession()])
        if (!active) return
        setProducts(p)
        setSettings(s)
        setSession(sess)
      } catch (err) {
        console.error(err)
        if (active) setLoadError(err.message || 'Erè koneksyon ak Supabase')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    const unsubProducts = db.subscribeToProducts(() => {
      db.getProducts().then(setProducts).catch(console.error)
    })
    const unsubAuth = db.subscribeToAuth((sess) => setSession(sess))
    return () => {
      active = false
      unsubProducts()
      unsubAuth()
    }
  }, [])

  useEffect(() => {
    if (admin) {
      db.getOrders().then(setOrders).catch(console.error)
    }
  }, [admin])

  function refreshProducts() {
    db.getProducts().then(setProducts).catch(console.error)
  }

  function handleAddToCart(productId, qty) {
    setCart(localStore.addToCart(productId, qty))
  }

  function handleUpdateQty(productId, qty) {
    setCart(localStore.updateCartQty(productId, qty))
  }

  function handleRemove(productId) {
    setCart(localStore.removeFromCart(productId))
  }

  function handleToggleFavorite(productId) {
    setFavorites(localStore.toggleFavorite(productId))
  }

  async function handlePlaceOrder(orderData) {
    const order = await db.addOrder(orderData)
    await Promise.all(orderData.items.map((item) => db.decrementStock(item.id, item.qty)))
    localStore.clearCart()
    setCart([])
    refreshProducts()
    return order
  }

  async function handleLogin(email, password) {
    return db.loginAdmin(email, password)
  }

  async function handleLogout() {
    await db.logoutAdmin()
  }

  async function handleSaveProduct(product) {
    await db.upsertProduct(product)
    refreshProducts()
  }

  async function handleDeleteProduct(id) {
    await db.deleteProduct(id)
    refreshProducts()
  }

  async function handleUpdateOrderStatus(orderId, status) {
    await db.updateOrderStatus(orderId, status)
    setOrders(await db.getOrders())
  }

  async function handleDeleteOrder(orderId) {
    await db.deleteOrder(orderId)
    setOrders(await db.getOrders())
  }

  async function handleSaveSettings(newSettings) {
    await db.saveSettings(newSettings)
    setSettings(newSettings)
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-forest font-display text-xl">
        Ap chaje Bon Pèpè...
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <p className="text-rust font-semibold mb-2">Pa gen koneksyon ak baz done a.</p>
          <p className="text-ink/60 text-sm max-w-md">
            Verifye VITE_SUPABASE_URL ak VITE_SUPABASE_ANON_KEY nan fichye .env, epi verifye tab yo egziste nan Supabase. ({loadError})
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartCount} favCount={favorites.length} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home products={products} favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
          <Route path="/shop" element={<Shop products={products} favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
          <Route path="/pwodwi/:id" element={<ProductDetail products={products} favorites={favorites} onToggleFavorite={handleToggleFavorite} onAddToCart={handleAddToCart} />} />
          <Route path="/panye" element={<Cart cart={cart} products={products} onUpdateQty={handleUpdateQty} onRemove={handleRemove} />} />
          <Route path="/favoris" element={<Favorites products={products} favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
          <Route path="/kase" element={<Checkout cart={cart} products={products} settings={settings} onPlaceOrder={handlePlaceOrder} />} />
          <Route path="/admin" element={admin ? <Navigate to="/admin/dashboard" /> : <AdminLogin onLogin={handleLogin} />} />
          <Route
            path="/admin/dashboard"
            element={
              admin ? (
                <AdminDashboard
                  products={products}
                  orders={orders}
                  settings={settings}
                  onSaveProduct={handleSaveProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onDeleteOrder={handleDeleteOrder}
                  onSaveSettings={handleSaveSettings}
                  onLogout={handleLogout}
                />
              ) : (
                <Navigate to="/admin" />
              )
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
