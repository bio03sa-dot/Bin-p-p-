import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

export default function Home({ products, favorites, onToggleFavorite }) {
  const featured = products.filter((p) => p.featured)

  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-14 grid sm:grid-cols-2 gap-8 items-center">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-rust">Chak pyès, byen chwazi</span>
          <h1 className="font-display text-5xl sm:text-6xl leading-[0.95] mt-3 text-forest">
            RAD PÈPÈ<br /><span className="text-rust">BON KALITE</span>
          </h1>
          <p className="mt-4 text-ink/70 max-w-md">
            Nou tcheke chak pyès pyès pa pyès anvan nou mete l sou sit la — pou ou jwenn kalite, san sipriz.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-6 bg-forest text-paper font-semibold px-6 py-3 rounded-full hover:bg-forest-light transition-colors"
          >
            Wè Boutik la
          </Link>
        </div>
        <div className="relative aspect-square bg-khaki/40 rounded-2xl overflow-hidden flex items-center justify-center">
          <span className="stamp text-forest px-4 py-2 bg-paper text-xl">BON PÈPÈ</span>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="font-display text-2xl text-forest mb-6">Pi Popilè Yo</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              isFavorite={favorites.includes(p.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
