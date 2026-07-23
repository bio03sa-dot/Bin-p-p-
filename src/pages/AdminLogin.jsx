import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await onLogin(email, password)
    setLoading(false)
    if (result.ok) {
      navigate('/admin/dashboard')
    } else {
      setError(result.message === 'Invalid login credentials' ? 'Imèl oswa modpas la pa kòrèk.' : result.message)
    }
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-24">
      <h1 className="font-display text-2xl text-forest mb-6 text-center">Login Admin</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Imèl"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-line rounded-lg px-4 py-2.5 bg-white/60"
          autoFocus
          required
        />
        <input
          type="password"
          placeholder="Modpas"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-line rounded-lg px-4 py-2.5 bg-white/60"
          required
        />
        {error && <p className="text-rust text-sm">{error}</p>}
        <button
          disabled={loading}
          className="bg-forest text-paper font-semibold py-2.5 rounded-full hover:bg-forest-light transition-colors disabled:opacity-60"
        >
          {loading ? 'Ap konekte...' : 'Konekte'}
        </button>
        <p className="text-xs text-ink/40 text-center">
          Sèvi ak imèl/modpas ou te kreye nan Supabase Authentication → Users
        </p>
      </form>
    </div>
  )
}
