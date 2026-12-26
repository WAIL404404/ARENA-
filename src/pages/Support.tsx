import { useState } from 'react'
import { Link } from 'react-router-dom'
import { faqs } from '../data/catalog'
import { money } from '../lib/format'
import { getOrder, paymentMethods, type Order } from '../lib/orders'
import { usePageTitle } from '../lib/usePageTitle'
import { Accordion, SectionHeading } from '../components/ui'
import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Lock,
  Search,
  Shield,
  Telegram,
  Whatsapp,
} from '../components/Icons'

const channels = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+212 6 00 00 00 00',
    hint: 'Réponse moyenne : 4 min · 9h – 23h',
    href: 'https://wa.me/212600000000',
    icon: <Whatsapp size={20} />,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@voltastore',
    hint: 'Canal d’annonces & restocks',
    href: 'https://t.me/voltastore',
    icon: <Telegram size={20} />,
  },
  {
    id: 'email',
    label: 'Email',
    value: 'support@volta.ma',
    hint: 'Pour les factures et litiges',
    href: 'mailto:support@volta.ma',
    icon: <Clock size={20} />,
  },
]

export function Support() {
  usePageTitle('Support')
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<Order | null | undefined>(undefined)

  const track = () => {
    const code = query.trim()
    if (!code) return
    setResult(getOrder(code) ?? null)
  }

  return (
    <div>
      <section className="border-b-2 border-ink bg-bone/50">
        <div className="shell py-10 lg:py-14">
          <p className="label flex items-center gap-2 text-ink/45">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" /> Support VOLTA
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,5.4vw,3.8rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
            On répond vite, et en vrai.
          </h1>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink/55">
            Une commande bloquée, un code qui ne passe pas, une question avant d’acheter ? Écrivez-nous en darija, en
            français ou en anglais — c’est une équipe humaine qui répond.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {channels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[16px] border-2 border-ink bg-paper p-4 transition-all hover:-translate-y-1 hover:shadow-hard"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-lime">
                    {channel.icon}
                  </span>
                  <ArrowRight size={16} className="text-ink/30 transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-3 font-display text-[16px] font-bold">{channel.label}</p>
                <p className="mt-0.5 break-all text-[12.5px] font-semibold">{channel.value}</p>
                <p className="mt-1 text-[11px] text-ink/45">{channel.hint}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="shell grid gap-12 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="suivi" className="scroll-mt-28 font-display text-2xl font-bold">
            Suivre une commande
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
            Entrez votre numéro <span className="font-mono">VLT-XXXXXX</span> pour retrouver le détail et le statut de
            livraison. Les commandes de cette démo sont stockées dans votre navigateur.
          </p>

          <div className="mt-4 flex gap-2">
            <label className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setResult(undefined)
                }}
                onKeyDown={(e) => e.key === 'Enter' && track()}
                placeholder="VLT-8F32KA"
                className="field pl-9 uppercase placeholder:normal-case"
              />
            </label>
            <button type="button" onClick={track} className="btn-ink btn-sm">
              Suivre
            </button>
          </div>

          {result === null && (
            <p className="mt-3 rounded-xl border border-dashed border-coral/50 bg-coral/5 p-3 text-[12px] text-ink/60">
              Aucune commande trouvée pour ce numéro dans ce navigateur. Vérifiez le code ou contactez le support.
            </p>
          )}

          {result && (
            <div className="mt-4 rounded-2xl border-2 border-ink bg-paper p-4">
              <div className="flex items-center justify-between">
                <p className="font-display text-[17px] font-bold">{result.id}</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em]">
                  <Check size={10} /> Confirmée
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40">
                {new Date(result.createdAt).toLocaleString('fr-FR')} · {result.customer.city}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 text-[12px]">
                {result.items.map((item) => (
                  <li key={`${item.slug}-${item.label}`} className="flex justify-between gap-3">
                    <span className="min-w-0 truncate">
                      {item.name} <span className="text-ink/40">×{item.qty}</span>
                    </span>
                    <span className="shrink-0 font-mono">{money(item.unitPrice * item.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3">
                <span className="font-display text-[14px] font-bold">Total</span>
                <span className="font-display text-lg font-extrabold">{money(result.total)}</span>
              </div>
              <Link to={`/commande/${result.id}`} className="btn-paper btn-sm mt-3 w-full">
                Voir la commande
              </Link>
            </div>
          )}

          <h2 id="paiement" className="mt-12 scroll-mt-28 font-display text-2xl font-bold">
            Moyens de paiement
          </h2>
          <div className="mt-3 space-y-2">
            {paymentMethods.map((method) => (
              <div key={method.id} className="flex items-start gap-3 rounded-xl border border-ink/15 bg-white/50 p-3">
                <span className="mt-0.5 text-ink/45">
                  <CreditCard size={17} />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">{method.label}</p>
                  <p className="text-[11.5px] text-ink/50">{method.hint}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-start gap-2 text-[11.5px] text-ink/45">
            <Lock size={13} className="mt-0.5 shrink-0" />
            Aucune donnée bancaire n’est stockée sur nos serveurs. Les paiements par carte passent par la page
            sécurisée de la banque (3D Secure).
          </p>

          <h2 id="garantie" className="mt-12 scroll-mt-28 font-display text-2xl font-bold">
            Garantie & remplacement
          </h2>
          <div className="mt-3 rounded-2xl border-2 border-ink bg-lime/50 p-4">
            <p className="flex items-center gap-2 font-display text-[15px] font-bold">
              <Shield size={17} /> Garantie VOLTA
            </p>
            <ul className="mt-3 space-y-2 text-[12.5px] leading-snug text-ink/70">
              {[
                'Top-ups & cartes : remplacement sous 24 h si le code ne passe pas.',
                'Abonnements : garantie sur toute la durée achetée.',
                'Un souci ? Envoyez la capture et votre numéro de commande sur WhatsApp.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-ink bg-paper">
                    <Check size={9} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="FAQ" title="Les réponses avant de demander." />
          <div className="mt-6">
            <Accordion items={faqs} />
          </div>

          <div className="mt-8 rounded-[18px] border-2 border-ink bg-ink p-5 text-paper">
            <h3 className="font-display text-xl font-bold">Un produit qui n’est pas au catalogue ?</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-paper/55">
              On commande sur demande : abonnements rares, jeux mobiles, cartes régionales. Envoyez le nom du produit et
              la quantité, on revient avec le prix en dirhams.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-semibold text-ink"
              >
                <Whatsapp size={14} /> Demander sur WhatsApp
              </a>
              <Link to="/boutique" className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-4 py-2 text-[12.5px] font-semibold hover:bg-paper/10">
                Voir la boutique <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
