import { supabase } from './supabaseClient'

// ---------- Helpers ----------
function mapProductFromDb(p) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: Number(p.price),
    compareAt: p.compare_at !== null ? Number(p.compare_at) : null,
    stock: p.stock,
    images: p.images || [],
    description: p.description || '',
    featured: p.featured,
  }
}

function mapProductToDb(p) {
  return {
    name: p.name,
    category: p.category,
    price: p.price,
    compare_at: p.compareAt,
    stock: p.stock,
    images: p.images || [],
    description: p.description || '',
    featured: !!p.featured,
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

// Rete koute chanjman an tan reyèl sou pwodwi yo (egzanp: stòk ki chanje sou yon lòt aparèy)
export function subscribeToProducts(onChange) {
  const channel = supabase
    .channel('products-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, onChange)
    .subscribe()
  return () => supabase.removeChannel(channel)
}

// ---------- Orders ----------
export async function getOrders() {
  const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function addOrder(order) {
  const { data, error } = await supabase
    .from('orders')
    .insert({
      customer: order.customer,
      method: order.method,
      items: order.items,
      total: order.total,
      status: 'Annatant',
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateOrderStatus(orderId, status) {
  const { error } = await supabase.from('orders').update({ status }).eq('id', orderId)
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
