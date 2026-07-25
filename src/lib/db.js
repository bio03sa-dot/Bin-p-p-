import { supabase } from './supabaseClient'

// ---------- Helpers ----------
function slugify(name) {
  return (
    name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    Math.random().toString(36).slice(2, 7)
  )
}

function mapProductFromDb(p) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: Number(p.price),
    compareAt: p.compare_at_price !== null ? Number(p.compare_at_price) : null,
    stock: p.stock,
    images: p.images || [],
    description: p.description || '',
    featured: !!p.is_featured,
  }
}

function mapProductToDb(p) {
  return {
    name: p.name,
    slug: p.slug || slugify(p.name || 'pwodwi'),
    category: p.category,
    price: p.price,
    compare_at_price: p.compareAt,
    stock: p.stock,
    images: p.images || [],
    description: p.description || '',
    is_featured: !!p.featured,
  }
}

// ---------- Products ----------
export async function getProducts() {
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data.map(mapProductFromDb)
}

export async function upsertProduct(product) {
  const payload = mapProductToDb(product)
  if (product.id) {
    const { data, error } = await supabase.from('products').update(payload).eq('id', product.id).select().single()
    if (error) throw error
    return mapProductFromDb(data)
  }
  const { data, error } = await supabase.from('products').insert(payload).select().single()
  if (error) throw error
  return mapProductFromDb(data)
}

export async function deleteProduct(id) {
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}

export async function decrementStock(id, qty) {
  const { data, error } = await supabase.from('products').select('stock').eq('id', id).single()
  if (error) throw error
  const newStock = Math.max(0, (data.stock || 0) - qty)
  const { error: updateError } = await supabase.from('products').update({ stock: newStock }).eq('id', id)
  if (updateError) throw updateError
}

// Rete koute chanjman an tan reyèl sou pwodwi yo
export function subscribeToProducts(onChange) {
  const channel = supabase
    .channel('products-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, onChange)
    .subscribe()
  return () => supabase.removeChannel(channel)
}

// ---------- Orders (orders + order_items, de tab separe) ----------
export async function getOrders() {
  const { data: orders, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
  if (error) throw error

  const orderIds = orders.map((o) => o.id)
  let itemsByOrder = {}
  if (orderIds.length) {
    const { data: items, error: itemsError } = await supabase.from('order_items').select('*').in('order_id', orderIds)
    if (itemsError) throw itemsError
    items.forEach((it) => {
      if (!itemsByOrder[it.order_id]) itemsByOrder[it.order_id] = []
      itemsByOrder[it.order_id].push(it)
    })
  }

  return orders.map((o) => ({
    id: o.id,
    customer: { name: o.customer_name, phone: o.customer_phone, address: o.customer_address },
    method: o.payment_method,
    status: o.status,
    total: Number(o.total),
    createdAt: o.created_at,
    items: (itemsByOrder[o.id] || []).map((it) => ({
      productId: it.product_id,
      name: it.product_name,
      price: Number(it.unit_price),
      qty: it.quantity,
    })),
  }))
}

export async function addOrder(order) {
  const orderId = crypto.randomUUID()

  const { error } = await supabase.from('orders').insert({
    id: orderId,
    customer_name: order.customer.name,
    customer_phone: order.customer.phone,
    customer_address: order.customer.address,
    payment_method: order.method,
    status: 'annatant',
    total: order.total,
  })
  if (error) throw error

  const itemRows = order.items.map((item) => ({
    order_id: orderId,
    product_id: item.id,
    product_name: item.name,
    unit_price: item.price,
    quantity: item.qty,
  }))
  const { error: itemsError } = await supabase.from('order_items').insert(itemRows)
  if (itemsError) throw itemsError

  return {
    id: orderId,
    customer: order.customer,
    method: order.method,
    items: order.items,
    total: order.total,
    status: 'annatant',
  }
}

export async function updateOrderStatus(orderId, status) {
  const { error } = await supabase.from('orders').update({ status }).eq('id', orderId)
  if (error) throw error
}

export async function deleteOrder(orderId) {
  const { error } = await supabase.from('orders').delete().eq('id', orderId)
  if (error) throw error
}

// ---------- Settings ----------
export async function getSettings() {
  const { data, error } = await supabase.from('settings').select('*').eq('id', 1).single()
  if (error) throw error
  return {
    whatsapp: data.whatsapp,
    email: data.email,
    moncashNumber: data.moncash_number,
    natcashNumber: data.natcash_number,
  }
}

export async function saveSettings(settings) {
  const { error } = await supabase
    .from('settings')
    .update({
      whatsapp: settings.whatsapp,
      email: settings.email,
      moncash_number: settings.moncashNumber,
      natcash_number: settings.natcashNumber,
    })
    .eq('id', 1)
  if (error) throw error
}

// ---------- Storage (foto pwodwi) ----------
export async function uploadProductImage(file) {
  const ext = file.name.split('.').pop()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { error } = await supabase.storage.from('product-images').upload(path, file)
  if (error) throw error
  const { data } = supabase.storage.from('product-images').getPublicUrl(path)
  return data.publicUrl
}

// ---------- Admin auth (Supabase Auth) ----------
export async function loginAdmin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { ok: false, message: error.message }
  return { ok: true, session: data.session }
}

export async function logoutAdmin() {
  await supabase.auth.signOut()
}

export async function getAdminSession() {
  const { data } = await supabase.auth.getSession()
  return data.session
}

export function subscribeToAuth(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session))
  return () => data.subscription.unsubscribe()
}
