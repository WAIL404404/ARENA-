import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { productBySlug } from '../data/catalog'
import { money } from '../lib/format'
import { getOrder, paymentMethods, type Order as OrderType } from '../lib/orders'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductCover } from '../components/ProductCover'
import { ArrowRight, Check, Clock, Copy, Telegram, Whatsapp } from '../components/Icons'

export function OrderPage() {
  usePageTitle('Confirmation de commande')
  const { id = '' } = useParams()
  const [order, setOrder] = useState<OrderType | undefined>()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setOrder(getOrder(id))
  }, [id])

  const payment = useMemo(
    () => paymentMethods.find((method) => method.id === order?.payment),
    [order],
  )

  if (!order) {
    return (
      <div className="shell flex flex-col items-center justify-center gap-5 py-28 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-dashed border-ink/25 text-2xl">
          🔍
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold">Commande introuvable</h1>
          <p className="mx-auto mt-2 max-w-sm text-[13.5px] text-ink/55">
            La commande <span className="font-mono">{id}</span> n’est pas enregistrée dans ce navigateur. Les commandes
            de démonstration sont stockées localement.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Link to="/boutique" className="btn-ink">
            Retour à la boutique <ArrowRight size={16} />
          </Link>
          <Link to="/support#suivi" className="btn-ghost">
            Suivre une commande
          </Link>
        </div>
      </div>
    )
  }

  const created = new Date(order.createdAt)

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden border-b-2 border-ink bg-lime">
        <div className="shell py-10 sm:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                <Check size={12} /> Commande confirmée
              </span>
              <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
                Merci {order.customer.name.split(' ')[0]} !
                <br />
                <span className="text-ink/55">Tout est en route.</span>
              </h1>
              <p className="mt-3 max-w-lg text-[13.5px] text-ink/65">
                Votre commande est enregistrée. Un message part sur WhatsApp ({order.customer.phone}) avec les codes
                et le guide d’activation.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-ink bg-paper p-4 shadow-hard sm:min-w-[250px]">
              <p className="label text-ink/40">Numéro de commande</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="font-display text-[24px] font-extrabold tracking-[-0.02em]">{order.id}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(order.id)
                    setCopied(true)
                    window.setTimeout(() => setCopied(false), 1800)
                  }}
                  className="grid h-7 w-7 place-items-center rounded-full border border-ink/25 hover:bg-ink/5"
                  aria-label="Copier le numéro de commande"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40">
                {created.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })} ·{' '}
                {created.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="shell mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <section className="rounded-[18px] border-2 border-ink bg-paper p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Suivi de livraison</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/55">
                <Clock size={11} /> En cours
              </span>
            </div>

            <ol className="mt-5 space-y-4">
              {[
                { title: 'Paiement confirmé', text: 'Commande enregistrée et vérifiée.', done: true },
                { title: 'Préparation des codes', text: 'Nos fournisseurs attribuent vos codes produits.', done: true },
                {
                  title: 'Livraison sur WhatsApp',
                  text: `Envoi vers ${order.customer.phone} et ${order.customer.email}.`,
                  done: false,
                },
              ].map((step) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink ${
                      step.done ? 'bg-ink text-lime' : 'bg-paper text-ink/40'
                    }`}
                  >
                    {step.done ? <Check size={11} /> : <Clock size={11} />}
                  </span>
                  <div>
                    <p className={`text-[13px] font-semibold ${step.done ? '' : 'text-ink/50'}`}>{step.title}</p>
                    <p className="mt-0.5 text-[11.5px] text-ink/50">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5 rounded-xl border border-dashed border-ink/25 bg-bone/40 p-3 text-[11.5px] leading-relaxed text-ink/55">
              Maquette de démonstration : aucun code réel n’est généré et aucun paiement n’a été débité. Sur une vraie
              boutique, cette page afficherait le code livré avec son bouton « copier ».
            </div>
          </section>

          <section className="rounded-[18px] border-2 border-ink bg-paper p-5">
            <h2 className="font-display text-lg font-bold">Votre commande</h2>
            <ul className="mt-4 divide-y divide-ink/10">
              {order.items.map((item) => {
                const product = productBySlug[item.slug]
                return (
                  <li key={`${item.slug}-${item.label}`} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    {product ? (
                      <ProductCover product={product} variant="mini" className="w-11 shrink-0" />
                    ) : (
                      <span className="h-11 w-11 shrink-0 rounded-lg border border-ink/20" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold">{item.name}</p>
                      <p className="line-clamp-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink/40">
                        {item.label}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-ink/45">×{item.qty}</span>
                    <span className="w-20 shrink-0 text-right font-display text-[13.5px] font-bold">
                      {money(item.unitPrice * item.qty)}
                    </span>
                  </li>
                )
              })}
            </ul>

            <dl className="mt-4 space-y-1.5 border-t border-ink/12 pt-3 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-ink/55">Sous-total</dt>
                <dd>{money(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-coral">
                  <dt>Remise {order.promo}</dt>
                  <dd>−{money(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink/55">Livraison numérique</dt>
                <dd>Offerte</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-ink/12 pt-2">
                <dt className="font-display text-[14px] font-bold">Total payé</dt>
                <dd className="font-display text-xl font-extrabold">{money(order.total)}</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-[18px] border-2 border-ink bg-paper p-5">
            <h2 className="font-display text-lg font-bold">Livraison</h2>
            <dl className="mt-3 space-y-2.5 text-[12.5px]">
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">Nom</dt>
                <dd className="mt-0.5 font-semibold">{order.customer.name}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">WhatsApp</dt>
                <dd className="mt-0.5 font-semibold">{order.customer.phone}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">Email</dt>
                <dd className="mt-0.5 break-all font-semibold">{order.customer.email}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">Ville</dt>
                <dd className="mt-0.5 font-semibold">{order.customer.city}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">Paiement</dt>
                <dd className="mt-0.5 font-semibold">{payment?.label ?? order.payment}</dd>
              </div>
              {order.note && (
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">Note</dt>
                  <dd className="mt-0.5 text-ink/70">{order.note}</dd>
                </div>
              )}
            </dl>
          </section>

          <section className="rounded-[18px] border-2 border-ink bg-ink p-5 text-paper">
            <h2 className="font-display text-lg font-bold">Besoin d’un coup de main ?</h2>
            <p className="mt-1 text-[12.5px] text-paper/55">
              Envoyez votre numéro de commande <span className="font-mono text-lime">{order.id}</span> au support, on
              répond en quelques minutes.
            </p>
            <div className="mt-4 grid gap-2">
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-lime py-2.5 text-[12.5px] font-semibold text-ink"
              >
                <Whatsapp size={15} /> WhatsApp
              </a>
              <a
                href="https://t.me/voltastore"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-paper/30 py-2.5 text-[12.5px] font-semibold text-paper hover:bg-paper/10"
              >
                <Telegram size={15} /> Telegram
              </a>
            </div>
          </section>

          <Link to="/boutique" className="btn-paper w-full">
            Continuer mes achats <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
