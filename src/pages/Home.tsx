import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  brands,
  categories,
  faqs,
  minPrice,
  productBySlug,
  products,
  reviews,
  type CategoryId,
} from '../data/catalog'
import { money } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductCard } from '../components/ProductCard'
import { ProductCover, accentHex, isDarkAccent } from '../components/ProductCover'
import { Marquee } from '../components/Marquee'
import { Accordion, SectionHeading, Stars, Sticker } from '../components/ui'
import {
  ArrowRight,
  ArrowUpRight,
  Bolt,
  Check,
  Clock,
  CreditCard,
  Shield,
  Sparkle,
  Telegram,
  Whatsapp,
} from '../components/Icons'

const heroProduct = productBySlug['free-fire-diamonds']

export function Home() {
  usePageTitle()
  const [active, setActive] = useState<'all' | CategoryId>('all')

  const list = useMemo(() => {
    const pool =
      active === 'all'
        ? products.filter((p) => p.featured)
        : products.filter((p) => p.category === active).sort((a, b) => b.sold - a.sold)
    return pool.slice(0, 8)
  }, [active])

  return (
    <div>
      {/* ------------------------------------------------------------- HERO */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              'linear-gradient(#131109 1px, transparent 1px), linear-gradient(90deg, #131109 1px, transparent 1px)',
            backgroundSize: '68px 68px',
          }}
        />
        <div className="shell relative grid items-center gap-14 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-coral" />
                </span>
                Marketplace digitale · Maroc
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">
                2 400+ commandes ce mois
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.45rem,5.6vw,4.7rem)] font-extrabold leading-[0.94] tracking-[-0.045em]">
              <span className="block">Le digital,</span>
              <span className="mt-1 inline bg-lime px-2 pb-0.5 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                livré en un éclair.
              </span>
            </h1>

            <p className="mt-6 max-w-[30rem] text-[14.5px] leading-relaxed text-ink/60 text-pretty">
              Top-ups gaming, abonnements, cartes cadeaux et outils IA. Paiement en dirhams, livraison en quelques
              minutes et un humain sur WhatsApp quand ça bloque.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/boutique" className="btn-ink">
                Explorer la boutique <ArrowRight size={17} />
              </Link>
              <Link to="/boutique?cat=gaming" className="btn-paper">
                Voir les top-ups gaming
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-ink/15 pt-5">
              {[
                { k: '4.9/5', v: '2 300+ avis clients' },
                { k: '0 – 2 min', v: 'Livraison numérique' },
                { k: '7j/7', v: 'Support en darija' },
              ].map((stat) => (
                <div key={stat.k}>
                  <dt className="font-display text-[19px] font-bold leading-none">{stat.k}</dt>
                  <dd className="mt-1.5 text-[11px] leading-tight text-ink/45">{stat.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* bento */}
          <div className="relative mx-auto w-full max-w-[420px] pb-20 sm:pb-16 lg:mx-0 lg:ml-auto">
            <div className="absolute -right-3 -top-4 z-20 rotate-[7deg]">
              <Sticker className="bg-lime">
                <Bolt size={11} /> Livraison 24/7
              </Sticker>
            </div>

            <div className="relative z-10 rounded-[20px] border-2 border-ink bg-paper p-3 shadow-hard-lg">
              <div className="flex items-center justify-between px-1 pb-2.5">
                <span className="label text-ink/45">Produit du moment</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-coral">-18%</span>
              </div>
              <ProductCover product={heroProduct} variant="hero" />
              <div className="flex items-center justify-between gap-3 px-1 pt-3">
                <div className="min-w-0">
                  <p className="font-display text-[17px] font-semibold leading-tight">{heroProduct.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-ink/50">
                    Dès {money(minPrice(heroProduct))} · 45k+ vendus
                  </p>
                </div>
                <Link
                  to={`/produit/${heroProduct.slug}`}
                  className="btn-ink btn-sm shrink-0"
                  aria-label={`Commander ${heroProduct.name}`}
                >
                  Commander
                </Link>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 z-20 w-[225px] rotate-[-3deg] rounded-xl border-2 border-ink bg-paper p-3 shadow-hard sm:left-2">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-lime">
                  <Check size={12} />
                </span>
                <p className="text-[12px] font-semibold leading-none">Commande livrée</p>
                <span className="ml-auto font-mono text-[10px] text-ink/45">47 s</span>
              </div>
              <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/45">
                #VLT-8F32 · 610 💎
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- BRANDS */}
      <div className="border-b-2 border-ink bg-bone/60 py-3.5">
        <Marquee>
          {brands.map((brand) => (
            <span key={brand} className="flex items-center gap-6">
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink/55">{brand}</span>
              <span className="text-[9px] text-ink/25">◆</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ------------------------------------------------------- CATEGORIES */}
      <section className="shell py-16 lg:py-20">
        <SectionHeading
          eyebrow="Catalogue"
          title="Six univers, un seul panier."
          subtitle="Tout est rangé par usage pour aller vite : tu cherches un top-up, un compte, un code ou un boost, tu tombes direct dessus."
          action={{ label: 'Tout le catalogue', to: '/boutique' }}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length
            const dark = isDarkAccent(cat.accent)
            return (
              <Link
                key={cat.id}
                to={`/boutique?cat=${cat.id}`}
                className="group relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-[18px] border-2 border-ink p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-hard"
                style={{ backgroundColor: accentHex[cat.accent] }}
              >
                <div className="flex items-start justify-between">
                  <span className={`font-mono text-[11px] tracking-[0.14em] ${dark ? 'text-paper/60' : 'text-ink/55'}`}>
                    {cat.glyph}
                  </span>
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full border-2 transition-transform duration-200 group-hover:rotate-45 ${
                      dark ? 'border-paper/50 bg-paper/15 text-paper' : 'border-ink bg-paper/70 text-ink'
                    }`}
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <div>
                  <h3
                    className={`font-display text-[24px] font-bold leading-none tracking-[-0.03em] ${
                      dark ? 'text-paper' : 'text-ink'
                    }`}
                  >
                    {cat.name}
                  </h3>
                  <p className={`mt-2 max-w-[28ch] text-[12.5px] leading-snug ${dark ? 'text-paper/75' : 'text-ink/65'}`}>
                    {cat.blurb}
                  </p>
                  <p
                    className={`mt-3 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      dark ? 'text-paper/55' : 'text-ink/50'
                    }`}
                  >
                    {count} produits
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* --------------------------------------------------------- FEATURED */}
      <section className="border-y-2 border-ink bg-white/35 py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Sélection"
            title="Ce que le Maroc achète cette semaine."
            subtitle="Les produits qui partent le plus vite, avec les options les plus demandées déjà prêtes."
            action={{ label: `Voir les ${products.length} produits`, to: '/boutique' }}
          />

          <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActive('all')}
              className={`chip shrink-0 ${active === 'all' ? 'chip-active' : 'hover:border-ink'}`}
            >
              <Sparkle size={12} /> Populaires
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`chip shrink-0 ${active === cat.id ? 'chip-active' : 'hover:border-ink'}`}
              >
                {cat.short}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {list.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- STEPS */}
      <section className="bg-ink py-16 text-paper lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="label flex items-center gap-2 text-lime">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
              Comment ça marche
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[0.94] tracking-[-0.035em]">
              Commander, c’est trois gestes.
              <span className="text-paper/35"> Pas cinq écrans.</span>
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-paper/55">
              On a supprimé tout ce qui ralentit une boutique digitale : pas de compte à créer, pas de formulaire
              interminable, pas de validation manuelle qui traîne.
            </p>
            <Link to="/boutique" className="btn-lime mt-7">
              Je commence <ArrowRight size={16} />
            </Link>
          </div>

          <ol className="relative space-y-4">
            {[
              {
                n: '01',
                title: 'Choisissez le produit',
                text: 'Montant, durée, région, plateforme : toutes les options sont sur la fiche, avec le prix qui se met à jour en direct.',
                chip: `${products.length} produits`,
                icon: <Bolt size={14} />,
              },
              {
                n: '02',
                title: 'Payez en dirhams',
                text: 'Carte CMI, virement, Cash Plus ou USDT. Le paiement est validé immédiatement, aucun frais caché.',
                chip: 'CMI · Cash Plus · USDT',
                icon: <CreditCard size={14} />,
              },
              {
                n: '03',
                title: 'Recevez en minutes',
                text: 'Code, clé ou accès envoyés sur WhatsApp et par email, avec un guide d’activation pas à pas.',
                chip: '0 – 2 min',
                icon: <Clock size={14} />,
              },
            ].map((step) => (
              <li
                key={step.n}
                className="group flex gap-4 rounded-2xl border border-paper/15 bg-paper/[0.04] p-4 transition-colors hover:border-lime/50 hover:bg-paper/[0.07] sm:gap-5 sm:p-5"
              >
                <span className="font-display text-[34px] font-extrabold leading-none text-lime sm:text-[42px]">
                  {step.n}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[18px] font-semibold leading-tight">{step.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-paper/55">{step.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-paper/20 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-paper/60">
                    {step.icon}
                    {step.chip}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------- PROMO */}
      <section className="shell pt-16">
        <div className="relative overflow-hidden rounded-[22px] border-2 border-ink bg-lime p-6 shadow-hard sm:p-9">
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="label text-ink/50">Offre de la semaine</p>
              <h2 className="mt-2 max-w-xl font-display text-[clamp(1.7rem,3.6vw,2.6rem)] font-bold leading-[0.95] tracking-[-0.035em]">
                3 produits gaming = -5% automatiquement.
              </h2>
              <p className="mt-2 max-w-lg text-[13.5px] text-ink/65">
                Utilisez le code <span className="font-mono font-bold">GAMING5</span> au paiement. Cumulable avec les
                prix déjà barrés.
              </p>
            </div>
            <Link to="/boutique?cat=gaming" className="btn-ink shrink-0">
              Composer mon pack <ArrowUpRight size={16} />
            </Link>
          </div>
          <Bolt className="absolute -right-6 -top-6 h-32 w-32 text-ink/10" size={128} />
        </div>
      </section>

      {/* ----------------------------------------------------------- REVIEWS */}
      <section className="shell py-16 lg:py-20">
        <SectionHeading
          eyebrow="Avis vérifiés"
          title="Ils ont commandé, ils ont reçu."
          subtitle="Des retours de clients à Casablanca, Rabat, Tanger ou Marrakech — la moyenne tourne autour de 4.9/5."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col justify-between rounded-[18px] border-2 border-ink bg-paper p-5 transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Stars value={5} showValue={false} size={13} />
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">
                    {review.city}
                  </span>
                </div>
                <blockquote className="mt-3 text-[13.5px] leading-relaxed text-ink/75">“{review.text}”</blockquote>
              </div>
              <figcaption className="mt-4 border-t border-ink/12 pt-3">
                <p className="text-[12.5px] font-semibold">{review.name}</p>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">{review.product}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------------- FAQ */}
      <section className="border-t-2 border-ink bg-bone/50 py-16 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="label flex items-center gap-2 text-ink/45">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" /> Questions fréquentes
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold leading-[0.95] tracking-[-0.035em]">
              Tout ce qu’on nous demande avant le premier clic.
            </h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-ink/55">
              Une question qui n’est pas là ? Le support répond en quelques minutes, en darija ou en français.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="https://wa.me/212600000000" target="_blank" rel="noreferrer" className="btn-paper btn-sm">
                <Whatsapp size={15} /> WhatsApp
              </a>
              <a href="https://t.me/voltastore" target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                <Telegram size={15} /> Telegram
              </a>
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/15 bg-paper p-4">
              <Shield size={20} className="mt-0.5 shrink-0" />
              <p className="text-[12px] leading-relaxed text-ink/60">
                <span className="font-semibold text-ink">Garantie VOLTA.</span> Code qui ne passe pas ? On remplace en
                moins de 24 h, sans discussion.
              </p>
            </div>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      {/* ---------------------------------------------------------- FINAL CTA */}
      <section className="shell py-16">
        <div className="relative overflow-hidden rounded-[24px] border-2 border-ink bg-ink px-6 py-12 text-center text-paper sm:px-10 sm:py-16">
          <p className="label text-lime">C’est le moment</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2.2rem,5.5vw,4rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
            T’as le produit en tête, on a la livraison.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[14px] text-paper/55">
            Un panier, un paiement, un code. Le tout sans quitter WhatsApp si tu as besoin d’aide.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/boutique" className="btn-lime">
              Explorer la boutique <ArrowRight size={16} />
            </Link>
            <Link to="/support" className="btn border-2 border-paper/30 bg-transparent text-paper hover:bg-paper/10">
              Parler au support
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
