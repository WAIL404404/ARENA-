import { Link } from 'react-router-dom'
import { products } from '../data/catalog'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductCard } from '../components/ProductCard'
import { ArrowRight, Bolt } from '../components/Icons'

export function NotFound() {
  usePageTitle('Page introuvable')
  const suggestions = products.filter((p) => p.featured).slice(0, 4)

  return (
    <div className="shell py-16 lg:py-24">
      <div className="flex flex-col items-start gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">
          <Bolt size={11} /> Erreur 404
        </span>
        <h1 className="max-w-2xl font-display text-[clamp(3rem,10vw,7rem)] font-extrabold leading-[0.82] tracking-[-0.05em]">
          Cette page a pris
          <br />
          <span className="text-ink/30">la sortie de secours.</span>
        </h1>
        <p className="max-w-md text-[14px] leading-relaxed text-ink/55">
          Le lien est peut-être périmé, ou le produit a changé de nom. La boutique est juste en dessous — et elle
          contient tout le reste.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link to="/boutique" className="btn-ink">
            Explorer la boutique <ArrowRight size={16} />
          </Link>
          <Link to="/" className="btn-paper">
            Retour à l’accueil
          </Link>
        </div>
      </div>

      <div className="mt-16">
        <p className="label text-ink/40">Au cas où</p>
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {suggestions.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
