// Panye ak Favori rete sou aparèy la (localStorage) — pa gen rezon pou yo
// senkwonize ant aparèy paske yo pa gen kont kliyan.

const KEYS = {
  cart: 'bp_cart',
  favorites: 'bp_favorites',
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
