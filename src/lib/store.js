import { seedProducts } from './seedData'

const KEYS = {
  products: 'bp_products',
  cart: 'bp_cart',
  favorites: 'bp_favorites',
  orders: 'bp_orders',
  admin: 'bp_admin_session',
  adminPass: 'bp_admin_password',
  settings: 'bp_settings',
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// ---------- Products ----------
export function getProducts() {
  let products = read(KEYS.products, null)
  if (!products) {
    products = seedProducts
    write(KEYS.products, products)
  }
  return products
}

export function saveProducts(products) {
  write(KEYS.products, products)
}

export function getProduct(id) {
  return getProducts().find((p) => p.id === id) || null
}

export function upsertProduct(product) {
  const products = getProducts()
  const idx = products.findIndex((p) => p.id === product.id)
  if (idx >= 0) {
    products[idx] = product
  } else {
    products.push({ ...product, id: product.id || `p${Date.now()}` })
  }
  saveProducts(products)
  return products
}

export function deleteProduct(id) {
  const products = getProducts().filter((p) => p.id !== id)
  saveProducts(products)
  return products
}

export function decrementStock(id, qty) {
  const products = getProducts()
  const idx = products.findIndex((p) => p.id === id)
  if (idx >= 0) {
    products[idx].stock = Math.max(0, (products[idx].stock || 0) - qty)
  }
  saveProducts(products)
}

// ---------- Cart ----------
export function getCart() {
  return read(KEYS.cart, [])
}

export function addToCart(productId, qty = 1) {
  const cart = getCart()
  const idx = cart.findIndex((i) => i.productId === productId)
  if (idx >= 0) {
    cart[idx].qty += qty
  } else {
    cart.push({ productId, qty })
  }
  write(KEYS.cart, cart)
  return cart
}

export function updateCartQty(productId, qty) {
  let cart = getCart()
  if (qty <= 0) {
    cart = cart.filter((i) => i.productId !== productId)
  } else {
    const idx = cart.findIndex((i) => i.productId === productId)
    if (idx >= 0) cart[idx].qty = qty
  }
  write(KEYS.cart, cart)
  return cart
}

export function removeFromCart(productId) {
  const cart = getCart().filter((i) => i.productId !== productId)
  write(KEYS.cart, cart)
  return cart
}

export function clearCart() {
  write(KEYS.cart, [])
}

// ---------- Favorites ----------
export function getFavorites() {
  return read(KEYS.favorites, [])
}

export function toggleFavorite(productId) {
  let favs = getFavorites()
  if (favs.includes(productId)) {
    favs = favs.filter((id) => id !== productId)
  } else {
    favs.push(productId)
  }
  write(KEYS.favorites, favs)
  return favs
}

// ---------- Orders ----------
export function getOrders() {
  return read(KEYS.orders, [])
}

export function addOrder(order) {
  const orders = getOrders()
  const newOrder = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
    status: 'Annatant',
    ...order,
  }
  orders.unshift(newOrder)
  write(KEYS.orders, orders)
  return newOrder
}

export function updateOrderStatus(orderId, status) {
  const orders = getOrders()
  const idx = orders.findIndex((o) => o.id === orderId)
  if (idx >= 0) orders[idx].status = status
  write(KEYS.orders, orders)
  return orders
}

// ---------- Shop settings ----------
const defaultSettings = {
  whatsapp: '50937000000',
  email: 'kontak@bonpepe.com',
  moncashNumber: '50937000000',
  natcashNumber: '50937000000',
}

export function getSettings() {
  return read(KEYS.settings, defaultSettings)
}

export function saveSettings(settings) {
  write(KEYS.settings, settings)
}

// ---------- Admin ----------
export function isAdmin() {
  return read(KEYS.admin, false) === true
}

export function getAdminPassword() {
  return read(KEYS.adminPass, 'bonpepe2026')
}

export function setAdminPassword(pass) {
  write(KEYS.adminPass, pass)
}

export function loginAdmin(password) {
  if (password === getAdminPassword()) {
    write(KEYS.admin, true)
    return true
  }
  return false
}

export function logoutAdmin() {
  write(KEYS.admin, false)
}
