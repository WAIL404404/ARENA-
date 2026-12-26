import { Link } from 'react-router-dom'
import { deliveryInfo, minPrice, oldPriceFor, type Product } from '../data/catalog'
import { money } from '../lib/format'
import { useCart } from '../lib/cart'
import { ProductCover } from './ProductCover'
import { Clock, Plus, Star } from './Icons'

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add, pushToast } = useCart()
  const from = minPrice(product)
  const old = oldPriceFor(product, from)
  const delivery = deliveryInfo[product.delivery]

  return (
    <article className="group flex flex-col">
      <Link to={`/produit/${product.slug}`} className="block focus-visible:outline-none">
        <div className="relative transition-transform duration-200 group-hover:-translate-y-1">
          <ProductCover product={product} />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border border-ink bg-paper/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em]">
            <Clock size={10} />
            {delivery.time}
          </span>
        </div>

        <div className="mt-3.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/45">
            <span>{product.brand}</span>
            <span className="inline-flex items-center gap-1 text-ink/60">
              <Star size={10} className="text-ink" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-1 font-display text-[17px] font-semibold leading-tight tracking-[-0.02em]">
            {product.name}
          </h3>

          {!compact && <p className="mt-0.5 line-clamp-1 text-[12.5px] text-ink/50">{product.tagline}</p>}
        </div>
      </Link>

      <div className="mt-2.5 flex items-end justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/40">dès</span>
          <span className="font-display text-[17px] font-bold leading-none">{money(from)}</span>
          <span className="text-[11px] text-ink/35 line-through">{money(old)}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            add(product)
            pushToast('Ajouté au panier', `${product.name} · dès ${money(from)}`)
          }}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-lime shadow-hard-sm transition-all duration-150 hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <Plus size={15} />
        </button>
      </div>
    </article>
  )
}
