import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  categoryById,
  defaultSelection,
  deliveryInfo,
  faqs,
  oldPriceFor,
  priceFor,
  productBySlug,
  products,
  reviews,
  type Product,
  type OptionGroup,
} from '../data/catalog'
import { money } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { useCart } from '../lib/cart'
import { ProductCard } from '../components/ProductCard'
import { ProductCover } from '../components/ProductCover'
import { Accordion, SectionHeading, Stars } from '../components/ui'
import {
  ArrowRight,
  Bolt,
  Check,
  Clock,
  Lock,
  Minus,
  Plus,
  Shield,
  Sparkle,
  Whatsapp,
} from '../components/Icons'
import { NotFound } from './NotFound'

export function ProductPage() {
  const { slug = '' } = useParams()
  const product = productBySlug[slug]
  if (!product) return <NotFound />
  return <ProductView key={product.slug} product={product} />
}

function ProductView({ product }: { product: Product }) {
  usePageTitle(product.name)
  const { add, pushToast } = useCart()
  const navigate = useNavigate()
  const [selection, setSelection] = useState<Record<string, string>>(() => defaultSelection(product))
  const [qty, setQty] = useState(1)

  const price = priceFor(product, selection)
  const oldPrice = oldPriceFor(product, price)
  const delivery = deliveryInfo[product.delivery]
  const category = categoryById[product.category]

  const related = useMemo(() => {
    const same = products.filter((p) => p.category === product.category && p.slug !== product.slug)
    const fill = products.filter((p) => p.slug !== product.slug && p.category !== product.category && p.featured)
    return [...same, ...fill].slice(0, 4)
  }, [product])

  const productFaqs = useMemo(
    () => [
      {
        q: 'Quel est le délai de livraison exact ?',
        a: `Ce produit est livré en ${delivery.time} (${delivery.short.toLowerCase()}). Vous recevez le code ou les accès sur WhatsApp et par email dès la confirmation du paiement.`,
      },
      {
        q: 'Dois-je partager mon mot de passe ?',
        a: 'Non. La majorité des produits fonctionnent avec un ID, un Player Tag ou une simple invitation. Si un login est nécessaire, c’est indiqué clairement et vous pouvez choisir une autre méthode.',
      },
      ...faqs.slice(3, 5),
    ],
    [delivery],
  )

  const addToCart = (openDrawer = true) => {
    add(product, selection, qty, { openDrawer })
    pushToast('Ajouté au panier', `${product.name} · ${qty} × ${money(price)}`)
  }

  return (
    <div className="pb-24 lg:pb-0">
      <div className="shell pt-6">
        <nav className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/40">
          <Link to="/" className="hover:text-ink">
            Accueil
          </Link>
          <span>/</span>
          <Link to="/boutique" className="hover:text-ink">
            Boutique
          </Link>
          <span>/</span>
          <Link to={`/boutique?cat=${product.category}`} className="hover:text-ink">
            {category?.short}
          </Link>
          <span>/</span>
          <span className="truncate text-ink/70">{product.name}</span>
        </nav>
      </div>

      <div className="shell grid gap-10 pb-4 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14 lg:gap-y-10 lg:pt-8">
        {/* cover */}
        <div className="lg:col-start-1 lg:row-start-1">
          <div className="relative">
            <ProductCover product={product} variant="hero" />
            <div className="absolute -bottom-3 left-4 flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1.5 shadow-hard-sm">
              <Clock size={12} />
              <span className="font-mono text-[10px] uppercase tracking-[0.1em]">Livraison {delivery.time}</span>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: <Bolt size={16} />, title: 'Livraison numérique', text: delivery.short },
              { icon: <Shield size={16} />, title: 'Garantie incluse', text: 'Remplacement sous 24 h' },
              { icon: <Lock size={16} />, title: 'Paiement sécurisé', text: 'CMI · Cash Plus · USDT' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-ink/15 bg-white/50 p-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[12.5px]">
                  {item.icon}
                  {item.title}
                </span>
                <p className="mt-1 text-[11.5px] leading-tight text-ink/50">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* buy box */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-[92px]">
          <div className="rounded-[20px] border-2 border-ink bg-paper p-5 shadow-hard sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-ink/25 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/60">
                {product.brand}
              </span>
              <Stars value={product.rating} size={12} />
            </div>

            <h1 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              {product.name}
            </h1>
            <p className="mt-1.5 text-[13px] text-ink/55">{product.tagline}</p>

            <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
              <span className="font-display text-[34px] font-extrabold leading-none">{money(price)}</span>
              <span className="text-[14px] text-ink/35 line-through">{money(oldPrice)}</span>
              <span className="mb-0.5 rounded-md bg-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                -{Math.round(((oldPrice - price) / oldPrice) * 100)}%
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40">
              {product.sold.toLocaleString('fr-FR')} vendus · {product.reviews.toLocaleString('fr-FR')} avis
            </p>

            <div className="mt-6 space-y-5">
              {product.options.map((group) => (
                <OptionPicker
                  key={group.id}
                  group={group}
                  selected={selection[group.id]}
                  onSelect={(valueId) => setSelection((prev) => ({ ...prev, [group.id]: valueId }))}
                />
              ))}
            </div>

            <div className="mt-6 flex items-stretch gap-2">
              <div className="flex items-center rounded-full border border-ink/25">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid h-11 w-10 place-items-center rounded-full hover:bg-ink/5"
                  aria-label="Diminuer la quantité"
                >
                  <Minus size={14} />
                </button>
                <span className="w-7 text-center font-mono text-[13px]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  className="grid h-11 w-10 place-items-center rounded-full hover:bg-ink/5"
                  aria-label="Augmenter la quantité"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button type="button" onClick={() => addToCart(true)} className="btn-ink flex-1">
                Ajouter au panier · {money(price * qty)}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(false)
                navigate('/paiement')
              }}
              className="btn-lime mt-2 w-full"
            >
              Acheter maintenant <ArrowRight size={16} />
            </button>

            <div className="mt-4 flex items-center justify-center gap-4 border-t border-ink/10 pt-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">
              <span className="inline-flex items-center gap-1">
                <Lock size={11} /> Paiement sécurisé
              </span>
              <span className="inline-flex items-center gap-1">
                <Shield size={11} /> Garantie 24 h
              </span>
            </div>

            <a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-bone/70 py-2.5 text-[12px] font-medium text-ink/65 transition-colors hover:bg-bone"
            >
              <Whatsapp size={14} /> Une question ? Écrivez-nous
            </a>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-ink/25 px-3 py-2.5 text-[11.5px] text-ink/55">
            <Sparkle size={14} className="shrink-0" />
            Code <span className="font-mono font-bold text-ink">VOLTA10</span> = 10% de remise au paiement.
          </div>
        </div>
        </div>

        {/* details */}
        <div className="lg:col-start-1 lg:row-start-2">
          <div className="mt-2 border-t border-ink/15 pt-8 lg:mt-0">
            <p className="label text-ink/40">À propos</p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight">
              {product.name}, en détail.
            </h2>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink/65">{product.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/15 bg-paper p-4">
                <p className="label text-ink/40">Inclus dans la commande</p>
                <ul className="mt-3 space-y-2">
                  {product.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink/70">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-ink bg-lime">
                        <Check size={9} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-ink/15 bg-paper p-4">
                <p className="label text-ink/40">Options disponibles</p>
                <dl className="mt-3 space-y-2 text-[12.5px]">
                  {product.options.map((group) => {
                    const value = group.values.find((v) => v.id === selection[group.id])
                    return (
                      <div key={group.id} className="flex items-baseline justify-between gap-3">
                        <dt className="text-ink/50">{group.label}</dt>
                        <dd className="text-right font-semibold">{value?.label ?? '—'}</dd>
                      </div>
                    )
                  })}
                  <div className="flex items-baseline justify-between gap-3 border-t border-ink/10 pt-2">
                    <dt className="text-ink/50">Emballage</dt>
                    <dd className="text-right font-semibold">100% digital</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <p className="label text-ink/40">Questions sur ce produit</p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight">Avant d’ajouter au panier.</h2>
            <div className="mt-4">
              <Accordion items={productFaqs} />
            </div>
          </div>
        </div>

      </div>

      <section className="shell mt-16">
        <div className="grid gap-8 rounded-[20px] border-2 border-ink bg-bone/40 p-5 sm:p-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div>
            <p className="label text-ink/40">Avis clients</p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight">Ce qu’ils en disent.</h2>
            <div className="mt-4 flex items-end gap-3">
              <span className="font-display text-[46px] font-extrabold leading-none">
                {product.rating.toFixed(1)}
              </span>
              <div className="pb-1">
                <Stars value={product.rating} size={14} showValue={false} />
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">
                  {product.reviews.toLocaleString('fr-FR')} avis vérifiés
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              {[
                { stars: 5, value: 82 },
                { stars: 4, value: 12 },
                { stars: 3, value: 4 },
                { stars: 2, value: 1 },
                { stars: 1, value: 1 },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-2">
                  <span className="w-8 font-mono text-[10px] text-ink/45">{row.stars}★</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                    <span className="block h-full rounded-full bg-ink" style={{ width: `${row.value}%` }} />
                  </span>
                  <span className="w-8 text-right font-mono text-[10px] text-ink/40">{row.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {reviews.slice(0, 2).map((review) => (
              <figure
                key={review.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-ink/15 bg-paper p-4"
              >
                <div>
                  <Stars value={5} size={12} showValue={false} />
                  <blockquote className="mt-2 text-[12.5px] leading-relaxed text-ink/70">
                    “{review.text}”
                  </blockquote>
                </div>
                <figcaption className="mt-3 border-t border-ink/10 pt-2">
                  <p className="text-[12px] font-semibold">{review.name}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">{review.city}</p>
                </figcaption>
              </figure>
            ))}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-lime p-4 sm:col-span-2">
              <p className="font-display text-[15px] font-bold">Achat 100% protégé</p>
              <p className="mt-1 text-[11.5px] leading-snug text-ink/65">
                Garantie remplacement sous 24 h + support WhatsApp 7j/7. Si le produit ne correspond pas à la fiche,
                on rembourse.
              </p>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1.5 text-[11.5px] font-semibold"
              >
                <Whatsapp size={13} /> Poser une question
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-16">
        <SectionHeading
          eyebrow="À compléter"
          title="Souvent acheté avec."
          action={{ label: `Voir ${category?.name}`, to: `/boutique?cat=${product.category}` }}
        />
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>

      {/* mobile buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="font-display text-[17px] font-bold leading-none">{money(price * qty)}</p>
            <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">
              {delivery.short} · {delivery.time}
            </p>
          </div>
          <button type="button" onClick={() => addToCart(true)} className="btn-ink btn-sm ml-auto flex-1">
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  )
}

function OptionPicker({
  group,
  selected,
  onSelect,
}: {
  group: OptionGroup
  selected: string
  onSelect: (valueId: string) => void
}) {
  const active = group.values.find((v) => v.id === selected)

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="label text-ink/45">{group.label}</p>
        {active?.note && <p className="text-[10.5px] text-ink/45">{active.note}</p>}
      </div>

      <div className={`mt-2 grid gap-1.5 ${group.values.length > 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {group.values.map((value) => {
          const isActive = value.id === selected
          return (
            <button
              key={value.id}
              type="button"
              onClick={() => onSelect(value.id)}
              aria-pressed={isActive}
              className={`relative rounded-xl border px-2 py-2 text-center transition-all ${
                isActive
                  ? 'border-ink bg-ink text-paper shadow-hard-sm'
                  : 'border-ink/20 bg-white/60 hover:border-ink'
              }`}
            >
              <span className="block text-[12.5px] font-semibold leading-tight">{value.label}</span>
              {group.main && value.price !== undefined ? (
                <span className={`mt-0.5 block font-mono text-[10px] ${isActive ? 'text-paper/60' : 'text-ink/45'}`}>
                  {money(value.price)}
                </span>
              ) : value.delta ? (
                <span className={`mt-0.5 block font-mono text-[10px] ${isActive ? 'text-paper/60' : 'text-ink/45'}`}>
                  {value.delta > 0 ? '+' : '−'}
                  {money(Math.abs(value.delta))}
                </span>
              ) : null}
              {value.tag && (
                <span
                  className={`mt-1 inline-block rounded px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] ${
                    isActive ? 'bg-lime text-ink' : 'bg-lime/60 text-ink/70'
                  }`}
                >
                  {value.tag}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
