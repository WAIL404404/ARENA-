import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  categories,
  minPrice,
  products,
  type CategoryId,
  type Delivery,
  type Product,
} from '../data/catalog'
import { priceBand } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductCard } from '../components/ProductCard'
import { accentHex } from '../components/ProductCover'
import { Close, Filter, Search } from '../components/Icons'

type Sort = 'popular' | 'price-asc' | 'price-desc' | 'rating'

const sortLabels: Record<Sort, string> = {
  popular: 'Populaires',
  'price-asc': 'Prix croissant',
  'price-desc': 'Prix décroissant',
  rating: 'Mieux notés',
}

const priceBands: { id: string; label: string }[] = [
  { id: 'moins-50', label: 'Moins de 50 DH' },
  { id: '50-150', label: '50 – 150 DH' },
  { id: '150-400', label: '150 – 400 DH' },
  { id: 'plus-400', label: '400 DH et +' },
]

const deliveryOptions: { id: Delivery; label: string }[] = [
  { id: 'instant', label: 'Instant (0 – 2 min)' },
  { id: 'express', label: 'Rapide (5 – 30 min)' },
  { id: 'activation', label: 'Traitement progressif' },
]

function priceOf(product: Product) {
  return minPrice(product)
}

export function Shop() {
  const [params, setParams] = useSearchParams()
  const activeCategory = categories.find((c) => c.id === params.get('cat'))
  usePageTitle(activeCategory ? activeCategory.name : 'Boutique')
  const [mobileFilters, setMobileFilters] = useState(false)

  const cat = params.get('cat') as CategoryId | null
  const query = params.get('q') ?? ''
  const sort = (params.get('sort') as Sort) ?? 'popular'
  const band = params.get('price') ?? 'all'
  const delivery = params.get('delivery') ?? 'all'

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((product) => {
      if (cat && product.category !== cat) return false
      if (band !== 'all' && priceBand(priceOf(product)) !== band) return false
      if (delivery !== 'all' && product.delivery !== delivery) return false
      if (q && !`${product.name} ${product.brand} ${product.tagline} ${product.category}`.toLowerCase().includes(q))
        return false
      return true
    })

    switch (sort) {
      case 'price-asc':
        return list.sort((a, b) => priceOf(a) - priceOf(b))
      case 'price-desc':
        return list.sort((a, b) => priceOf(b) - priceOf(a))
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating)
      default:
        return list.sort((a, b) => b.sold - a.sold)
    }
  }, [cat, query, sort, band, delivery])

  const activeCount = [cat, query, band !== 'all' ? band : null, delivery !== 'all' ? delivery : null].filter(
    Boolean,
  ).length

  const reset = () => setParams(new URLSearchParams(), { replace: true })

  const countFor = (predicate: (p: Product) => boolean) => products.filter(predicate).length

  const FilterGroups = () => (
    <div className="space-y-7">
      <div>
        <p className="label text-ink/40">Catégories</p>
        <div className="mt-3 space-y-1">
          <button
            type="button"
            onClick={() => setParam('cat', null)}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
              !cat ? 'bg-ink text-paper' : 'hover:bg-ink/5'
            }`}
          >
            <span>Tous les produits</span>
            <span className="font-mono text-[10px] opacity-60">{products.length}</span>
          </button>
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.id).length
            const activeCat = cat === c.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setParam('cat', activeCat ? null : c.id)}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                  activeCat ? 'bg-ink text-paper' : 'hover:bg-ink/5'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full border border-ink/30"
                    style={{ backgroundColor: accentHex[c.accent] }}
                  />
                  {c.name}
                </span>
                <span className="font-mono text-[10px] opacity-60">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <p className="label text-ink/40">Budget</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setParam('price', null)}
            className={`chip ${band === 'all' ? 'chip-active' : 'hover:border-ink'}`}
          >
            Tous
          </button>
          {priceBands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setParam('price', band === b.id ? null : b.id)}
              className={`chip ${band === b.id ? 'chip-active' : 'hover:border-ink'}`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label text-ink/40">Livraison</p>
        <div className="mt-3 space-y-1">
          <button
            type="button"
            onClick={() => setParam('delivery', null)}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] ${
              delivery === 'all' ? 'bg-ink/5 font-semibold' : 'hover:bg-ink/5'
            }`}
          >
            Peu importe
          </button>
          {deliveryOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setParam('delivery', delivery === option.id ? null : option.id)}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] ${
                delivery === option.id ? 'bg-ink/5 font-semibold' : 'hover:bg-ink/5'
              }`}
            >
              {option.label}
              <span className="font-mono text-[10px] text-ink/40">
                {countFor((p) => p.delivery === option.id)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-ink/25 p-3">
        <p className="label text-ink/40">Besoin d’aide ?</p>
        <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
          Dites-nous ce que vous cherchez, on trouve le produit et on vous guide.
        </p>
        <Link to="/support" className="mt-2 inline-block text-[12px] font-semibold underline underline-offset-4">
          Contacter le support
        </Link>
      </div>
    </div>
  )

  return (
    <div>
      <section className="border-b-2 border-ink bg-bone/50">
        <div className="shell py-9 lg:py-12">
          <nav className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/40">
            <Link to="/" className="hover:text-ink">
              Accueil
            </Link>
            <span>/</span>
            <span className="text-ink/70">Boutique</span>
            {cat && (
              <>
                <span>/</span>
                <span className="text-ink/70">{categories.find((c) => c.id === cat)?.short}</span>
              </>
            )}
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
                {cat ? categories.find((c) => c.id === cat)?.name : 'La boutique'}
                <span className="text-coral">.</span>
              </h1>
              <p className="mt-2 max-w-xl text-[13.5px] text-ink/55">
                {cat
                  ? categories.find((c) => c.id === cat)?.blurb
                  : 'Top-ups, abonnements, cartes cadeaux, IA et boosts. Toutes les options sont déjà sur la fiche produit.'}
              </p>
            </div>

            <div className="w-full max-w-sm">
              <label className="relative block">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" />
                <input
                  value={query}
                  onChange={(e) => setParam('q', e.target.value || null)}
                  placeholder="Rechercher un produit, une marque…"
                  className="w-full rounded-full border border-ink/25 bg-paper py-3 pl-10 pr-4 text-[13px] outline-none transition focus:border-ink"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      <div className="shell grid gap-8 py-8 lg:grid-cols-[236px_1fr] lg:gap-10 lg:py-10">
        <aside className="hidden lg:block">
          <div className="sticky top-[92px]">
            {activeCount > 0 && (
              <button
                type="button"
                onClick={reset}
                className="mb-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-coral hover:underline"
              >
                <Close size={12} /> Réinitialiser ({activeCount})
              </button>
            )}
            <FilterGroups />
          </div>
        </aside>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/45">
              {filtered.length} produit{filtered.length === 1 ? '' : 's'}
              {query && <span className="text-ink/70"> · « {query} »</span>}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileFilters(true)}
                className="chip lg:hidden"
              >
                <Filter size={12} /> Filtres
                {activeCount > 0 && <span className="text-coral">({activeCount})</span>}
              </button>

              <label className="flex items-center gap-2 text-[11px] text-ink/50">
                <span className="hidden sm:inline">Trier</span>
                <select
                  value={sort}
                  onChange={(e) => setParam('sort', e.target.value)}
                  className="rounded-full border border-ink/25 bg-paper px-3 py-2 text-[12px] font-medium text-ink outline-none focus:border-ink"
                >
                  {(Object.keys(sortLabels) as Sort[]).map((key) => (
                    <option key={key} value={key}>
                      {sortLabels[key]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
              <span className="font-display text-5xl">🤔</span>
              <div>
                <p className="font-display text-2xl font-semibold">Aucun produit ne correspond</p>
                <p className="mt-1 text-[13px] text-ink/50">
                  Essayez un autre mot-clé ou retirez un filtre — on a peut-être ça sous un autre nom.
                </p>
              </div>
              <button type="button" onClick={reset} className="btn-paper btn-sm">
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl border-2 border-ink bg-lime/60 p-5">
            <p className="font-display text-lg font-semibold">Un produit qui n’est pas dans la liste ?</p>
            <p className="mt-1 text-[12.5px] text-ink/65">
              On commande sur demande : abonnements rares, jeux mobiles, cartes régionales. Écrivez-nous avec le nom du
              produit et la quantité.
            </p>
            <Link to="/support" className="btn-ink btn-sm mt-3">
              Demander un produit
            </Link>
          </div>
        </section>
      </div>

      {/* mobile filters */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[65] lg:hidden">
          <button
            type="button"
            aria-label="Fermer les filtres"
            onClick={() => setMobileFilters(false)}
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[24px] border-t-2 border-ink bg-paper p-5 animate-slide-up">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Filtres</h2>
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/20"
                aria-label="Fermer"
              >
                <Close size={16} />
              </button>
            </div>
            <FilterGroups />
            <div className="sticky bottom-0 mt-6 flex gap-2 border-t border-ink/10 bg-paper pt-4">
              <button type="button" onClick={reset} className="btn-ghost btn-sm flex-1">
                Réinitialiser
              </button>
              <button type="button" onClick={() => setMobileFilters(false)} className="btn-ink btn-sm flex-1">
                Voir {filtered.length} produits
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="shell pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/30">
        Prix en dirhams · livraison numérique incluse · aucun frais caché
      </p>
    </div>
  )
}
