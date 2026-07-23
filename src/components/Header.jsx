import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Header({ cartCount, favCount }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function onSearch(e) {
    e.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="font-display text-2xl tracking-tight text-forest shrink-0">
          BON <span className="text-rust">PÈPÈ</span>
        </Link>

        <form onSubmit={onSearch} className="flex-1 hidden sm:flex">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chèche yon atik..."
            className="w-full bg-white/60 border border-line rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rust"
          />
        </form>

        <nav className="flex items-center gap-4 text-sm font-medium ml-auto">
          <Link to="/shop" className="hover:text-rust transition-colors">Boutik</Link>
          <Link to="/favoris" className="hover:text-rust transition-colors relative">
            Favori
            {favCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-rust text-paper text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{favCount}</span>
            )}
          </Link>
          <Link to="/panye" className="hover:text-rust transition-colors relative">
            Panye
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-rust text-paper text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{cartCount}</span>
            )}
          </Link>
        </nav>
      </div>
      <form onSubmit={onSearch} className="sm:hidden px-4 pb-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Chèche yon atik..."
          className="w-full bg-white/60 border border-line rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rust"
        />
      </form>
    </header>
  )
}
