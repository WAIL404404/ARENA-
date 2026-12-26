import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productBySlug } from '../data/catalog'
import { money, orderCode } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { lineLabel, linePrice, promoCodes, useCart } from '../lib/cart'
import { cities, paymentMethods, saveOrder } from '../lib/orders'
import { ProductCover } from '../components/ProductCover'
import { ArrowLeft, ArrowRight, Check, CreditCard, Lock, Shield, Wallet } from '../components/Icons'

type Form = { name: string; email: string; phone: string; city: string; note: string }

export function Checkout() {
  usePageTitle('Paiement')
  const { lines, subtotal, remove, setQty, clear, pushToast } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState<Form>({ name: '', email: '', phone: '', city: '', note: '' })
  const [payment, setPayment] = useState(paymentMethods[0].id)
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<Record<keyof Form | 'promo', string>>>({})
  const [placed, setPlaced] = useState(false)

  const discount = useMemo(
    () => (promo ? Math.round((subtotal * promoCodes[promo].percent) / 100) : 0),
    [promo, subtotal],
  )
  const total = Math.max(0, subtotal - discount)

  const eta = useMemo(() => {
    const rank = { instant: 0, express: 1, activation: 2 } as const
    const worst = lines.reduce((acc, line) => {
      const product = productBySlug[line.slug]
      return product ? Math.max(acc, rank[product.delivery]) : acc
    }, 0)
    return worst === 0 ? '0 – 2 min' : worst === 1 ? '5 – 30 min' : '1 – 72 h'
  }, [lines])

  const update = (key: keyof Form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase()
    if (!code) return
    if (promoCodes[code]) {
      setPromo(code)
      setErrors((prev) => ({ ...prev, promo: undefined }))
      pushToast('Code appliqué', promoCodes[code].label)
    } else {
      setPromo(null)
      setErrors((prev) => ({ ...prev, promo: 'Code invalide. Essayez VOLTA10.' }))
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof Form, string>> = {}
    if (form.name.trim().length < 3) nextErrors.name = 'Indiquez votre nom complet.'
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(form.email.trim())) nextErrors.email = 'Email invalide.'
    if (form.phone.replace(/\D/g, '').length < 9) nextErrors.phone = 'Numéro WhatsApp invalide (9 chiffres min).'
    if (!form.city) nextErrors.city = 'Choisissez votre ville.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      pushToast('Formulaire incomplet', 'Vérifiez les champs en rouge.')
      return
    }

    const id = orderCode()
    saveOrder({
      id,
      createdAt: new Date().toISOString(),
      customer: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), city: form.city },
      payment,
      note: form.note.trim() || undefined,
      items: lines.map((line) => {
        const product = productBySlug[line.slug]
        return {
          slug: line.slug,
          name: product?.name ?? line.slug,
          label: lineLabel(line),
          qty: line.qty,
          unitPrice: linePrice(line),
        }
      }),
      subtotal,
      discount,
      total,
      promo: promo ?? undefined,
      status: 'paid',
    })

    setPlaced(true)
    clear()
    navigate(`/commande/${id}`)
  }

  if (lines.length === 0 && !placed) {
    return (
      <div className="shell flex flex-col items-center justify-center gap-5 py-28 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-2xl border-2 border-dashed border-ink/25 font-display text-3xl">
          🧾
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold">Votre panier est vide</h1>
          <p className="mt-2 max-w-sm text-[13.5px] text-ink/55">
            Ajoutez un produit pour passer au paiement. Ça prend deux clics, promis.
          </p>
        </div>
        <Link to="/boutique" className="btn-ink">
          Retour à la boutique <ArrowRight size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-bone/30">
      <div className="shell py-8 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/boutique"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45 hover:text-ink"
            >
              <ArrowLeft size={12} /> Continuer mes achats
            </Link>
            <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              Paiement sécurisé<span className="text-coral">.</span>
            </h1>
          </div>

          <ol className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em]">
            {['Panier', 'Paiement', 'Livraison'].map((step, index) => (
              <li key={step} className="flex items-center gap-1.5">
                <span
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 ${
                    index === 1 ? 'border-ink bg-ink text-paper' : index === 0 ? 'border-ink/30 text-ink/50' : 'border-ink/20 text-ink/35'
                  }`}
                >
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-lime text-[8px] font-bold text-ink">
                    {index === 0 ? '✓' : index + 1}
                  </span>
                  {step}
                </span>
                {index < 2 && <span className="text-ink/25">—</span>}
              </li>
            ))}
          </ol>
        </div>

        <form onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <div className="space-y-4">
            {/* contact */}
            <section className="rounded-[18px] border-2 border-ink bg-paper p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink font-mono text-[10px] text-paper">
                  1
                </span>
                <h2 className="font-display text-lg font-bold">Vos coordonnées</h2>
              </div>
              <p className="mt-1 pl-9 text-[12px] text-ink/50">
                C’est là qu’on envoie vos codes. Vérifiez bien l’email et le WhatsApp.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Field label="Nom complet" error={errors.name} className="sm:col-span-2">
                  <input
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Ex : Yassine Bennani"
                    className="field"
                    autoComplete="name"
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="vous@email.com"
                    className="field"
                    autoComplete="email"
                  />
                </Field>
                <Field label="WhatsApp" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="06 12 34 56 78"
                    className="field"
                    autoComplete="tel"
                  />
                </Field>
                <Field label="Ville" error={errors.city}>
                  <select value={form.city} onChange={(e) => update('city', e.target.value)} className="field">
                    <option value="">Choisir une ville</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Note (optionnel)">
                  <input
                    value={form.note}
                    onChange={(e) => update('note', e.target.value)}
                    placeholder="ID joueur, @username…"
                    className="field"
                  />
                </Field>
              </div>
            </section>

            {/* payment */}
            <section className="rounded-[18px] border-2 border-ink bg-paper p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink font-mono text-[10px] text-paper">
                  2
                </span>
                <h2 className="font-display text-lg font-bold">Moyen de paiement</h2>
              </div>
              <p className="mt-1 pl-9 text-[12px] text-ink/50">
                Tous les paiements sont en dirhams. Aucun frais n’est ajouté au total.
              </p>

              <div className="mt-4 space-y-2">
                {paymentMethods.map((method) => {
                  const active = payment === method.id
                  return (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors focus-within:ring-2 focus-within:ring-violet focus-within:ring-offset-2 focus-within:ring-offset-paper ${
                        active ? 'border-ink bg-lime/25' : 'border-ink/20 bg-white/40 hover:border-ink/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={active}
                        onChange={() => setPayment(method.id)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 ${
                          active ? 'border-ink bg-ink text-lime' : 'border-ink/30'
                        }`}
                      >
                        {active && <Check size={10} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[13.5px] font-semibold">{method.label}</span>
                          {method.id === 'cmi' && (
                            <span className="rounded bg-ink px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-lime">
                              Recommandé
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-[11.5px] text-ink/50">{method.hint}</span>
                        {active && <span className="mt-1 block text-[11px] text-ink/60">{method.detail}</span>}
                      </span>
                      <span className="mt-0.5 shrink-0 text-ink/40">
                        {method.id === 'usdt' ? <Wallet size={18} /> : <CreditCard size={18} />}
                      </span>
                    </label>
                  )
                })}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-dashed border-ink/25 bg-bone/50 p-3 text-[11.5px] leading-relaxed text-ink/55">
                <Lock size={14} className="mt-0.5 shrink-0" />
                <span>
                  Maquette de démonstration : aucune carte n’est débitée et aucune donnée bancaire n’est demandée. La
                  commande est simulée, les codes ne sont pas réels.
                </span>
              </div>
            </section>

            <section className="rounded-[18px] border border-ink/15 bg-paper/70 p-4">
              <div className="flex items-start gap-2.5">
                <Shield size={18} className="mt-0.5 shrink-0" />
                <p className="text-[12px] leading-relaxed text-ink/60">
                  <span className="font-semibold text-ink">Garantie VOLTA :</span> si un code ne fonctionne pas, on le
                  remplace sous 24 h. Conservez votre numéro de commande, il sert de preuve.
                </p>
              </div>
            </section>
          </div>

          {/* summary */}
          <aside className="lg:sticky lg:top-[92px] lg:self-start">
            <div className="rounded-[18px] border-2 border-ink bg-paper p-5 shadow-hard">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-lg font-bold">Récapitulatif</h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40">
                  {lines.length} ligne{lines.length === 1 ? '' : 's'}
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {lines.map((line) => {
                  const product = productBySlug[line.slug]
                  if (!product) return null
                  return (
                    <li key={line.key} className="flex gap-3">
                      <ProductCover product={product} variant="mini" className="w-11 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12.5px] font-semibold leading-tight">{product.name}</p>
                        <p className="mt-0.5 line-clamp-1 font-mono text-[9px] uppercase tracking-[0.08em] text-ink/40">
                          {lineLabel(line)}
                        </p>
                        <div className="mt-1 flex items-center gap-2 font-mono text-[10.5px] text-ink/55">
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty - 1)}
                            className="grid h-5 w-5 place-items-center rounded-full border border-ink/20 hover:bg-ink/5"
                            aria-label="Moins"
                          >
                            −
                          </button>
                          {line.qty}
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty + 1)}
                            className="grid h-5 w-5 place-items-center rounded-full border border-ink/20 hover:bg-ink/5"
                            aria-label="Plus"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(line.key)}
                            className="ml-1 text-ink/30 hover:text-coral"
                          >
                            retirer
                          </button>
                        </div>
                      </div>
                      <span className="shrink-0 font-display text-[13.5px] font-bold">
                        {money(linePrice(line) * line.qty)}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-5 border-t border-ink/12 pt-4">
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value)
                      setErrors((prev) => ({ ...prev, promo: undefined }))
                    }}
                    placeholder="Code promo (VOLTA10)"
                    className="field flex-1 py-2 text-[12px] uppercase placeholder:normal-case"
                  />
                  <button type="button" onClick={applyPromo} className="btn-paper btn-sm">
                    Appliquer
                  </button>
                </div>
                {errors.promo && <p className="mt-1.5 text-[11px] text-coral">{errors.promo}</p>}
                {promo && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-ink/60">
                    <Check size={11} /> {promoCodes[promo].label}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setPromo(null)
                        setPromoInput('')
                      }}
                      className="ml-auto text-ink/40 underline"
                    >
                      retirer
                    </button>
                  </p>
                )}
              </div>

              <dl className="mt-4 space-y-2 border-t border-ink/12 pt-4 text-[12.5px]">
                <div className="flex justify-between">
                  <dt className="text-ink/55">Sous-total</dt>
                  <dd>{money(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-coral">
                    <dt>Remise {promo}</dt>
                    <dd>−{money(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-ink/55">Livraison numérique</dt>
                  <dd className="font-mono text-[11px] uppercase tracking-[0.08em]">Offerte</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/55">Délai estimé</dt>
                  <dd className="font-semibold">{eta}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex items-center gap-1.5 rounded-lg bg-lime/50 px-2 py-1 text-[11.5px] font-medium">
                    <Check size={11} /> Vous économisez {money(discount)}
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-ink/12 pt-3">
                  <dt className="font-display text-[15px] font-bold">Total</dt>
                  <dd className="font-display text-2xl font-extrabold">{money(total)}</dd>
                </div>
              </dl>

              <button type="submit" className="btn-ink mt-4 w-full">
                Confirmer la commande <ArrowRight size={16} />
              </button>
              <p className="mt-2 text-center font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/40">
                Commande simulée · démo
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  )
}

function Field({
  label,
  error,
  children,
  className = '',
}: {
  label: string
  error?: string
  children: ReactNode
  className?: string
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/45">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] font-medium text-coral">{error}</span>}
    </label>
  )
}
