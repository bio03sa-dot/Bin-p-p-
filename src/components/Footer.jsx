import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-line mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row justify-between gap-4 text-sm text-ink/60">
        <div>
          <div className="font-display text-lg text-forest">BON <span className="text-rust">PÈPÈ</span></div>
          <p className="mt-1">Rad pèpè bon kalite, dirèk pou ou.</p>
        </div>
        <div className="flex gap-6">
          <Link to="/shop" className="hover:text-rust">Boutik</Link>
          <Link to="/admin" className="hover:text-rust">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
