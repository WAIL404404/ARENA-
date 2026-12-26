import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { productBySlug } from '../data/catalog'
import { money } from '../lib/format'
import { lineLabel, linePrice, useCart } from '../lib/cart'
import { ProductCover } from './ProductCover'
import { ArrowRight, Close, Lock, Minus, Plus, Trash } from './Icons'

export function CartDrawer() {
  const { lines, drawerOpen, setDrawerOpen, remove, setQty, subtotal, count, clear } = useCart()

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [drawerOpen, setDrawerOpen])

  return (
    <div className={`fixed inset-0 z-[65] ${drawerOpen ? '' : 'pointer-events-none'}`} aria-hidden={!drawerOpen}>
      <div
        onClick={() => setDrawerOpen(false)}
        className={`absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Panier"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[430px] flex-col border-l-2 border-ink bg-paper transition-transform duration-300 ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">Votre sélection</p>
            <h2 className="font-display text-2xl font-bold leading-tight">
              Panier <span className="text-ink/35">({count})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 hover:bg-ink/5"
            aria-label="Fermer le panier"
          >
            <Close size={17} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-2xl border-2 border-dashed border-ink/25">
              <span className="font-display text-3xl">🛒</span>
            </div>
            <div>
              <p className="font-display text-xl font-semibold">Panier vide, pour l’instant</p>
              <p className="mt-1 text-sm text-ink/55">
                Top-ups, abonnements, cartes cadeaux : choisissez ce qu’il vous faut, on livre en quelques minutes.
              </p>
            </div>
            <Link to="/boutique" onClick={() => setDrawerOpen(false)} className="btn-lime mt-2">
              Explorer la boutique <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-dashed border-ink/30 bg-bone/60 px-3 py-2 text-[11.5px] text-ink/65">
                <Lock size={13} />
                Code <span className="font-mono font-bold">VOLTA10</span> = -10% au paiement
              </div>

              <ul className="space-y-3">
                {lines.map((line) => {
                  const product = productBySlug[line.slug]
                  if (!product) return null
                  const unit = linePrice(line)
                  return (
                    <li key={line.key} className="flex gap-3 rounded-2xl border border-ink/12 bg-white/50 p-2.5">
                      <Link to={`/produit/${product.slug}`} onClick={() => setDrawerOpen(false)} className="shrink-0">
                        <ProductCover product={product} variant="mini" className="w-[62px]" />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/produit/${product.slug}`}
                            onClick={() => setDrawerOpen(false)}
                            className="text-[13.5px] font-semibold leading-tight hover:underline"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => remove(line.key)}
                            className="mt-0.5 shrink-0 text-ink/35 transition-colors hover:text-coral"
                            aria-label="Retirer du panier"
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                        <p className="mt-0.5 line-clamp-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink/45">
                          {lineLabel(line)}
                        </p>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-full border border-ink/20">
                            <button
                              type="button"
                              onClick={() => setQty(line.key, line.qty - 1)}
                              className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink/5"
                              aria-label="Diminuer la quantité"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center font-mono text-[11.5px]">{line.qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(line.key, line.qty + 1)}
                              className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink/5"
                              aria-label="Augmenter la quantité"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="font-display text-[15px] font-bold">{money(unit * line.qty)}</span>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <button
                type="button"
                onClick={clear}
                className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40 underline-offset-4 hover:text-coral hover:underline"
              >
                Vider le panier
              </button>
            </div>

            <div className="border-t-2 border-ink bg-bone/70 px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/60">Sous-total</span>
                <span className="font-display text-xl font-bold">{money(subtotal)}</span>
              </div>
              <p className="mt-1 text-[11.5px] text-ink/45">
                Livraison numérique incluse · remise appliquée à l’étape suivante
              </p>
              <Link to="/paiement" onClick={() => setDrawerOpen(false)} className="btn-ink mt-3 w-full">
                Passer au paiement <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="mt-2 w-full rounded-full py-2 text-center text-[12.5px] font-medium text-ink/55 hover:text-ink"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
