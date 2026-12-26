import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/catalog'
import { useCart } from '../lib/cart'
import { ArrowUpRight, Bolt, Instagram, Telegram, Whatsapp } from './Icons'

const helpLinks = [
  { label: 'Centre d’aide', to: '/support' },
  { label: 'Suivi de commande', to: '/support#suivi' },
  { label: 'Moyens de paiement', to: '/support#paiement' },
  { label: 'Garantie & remboursement', to: '/support#garantie' },
]

export function Footer() {
  const { pushToast } = useCart()
  const [email, setEmail] = useState('')

  return (
    <footer className="mt-24 border-t-2 border-ink bg-ink text-paper">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-lime bg-lime text-ink">
              <Bolt size={18} />
            </span>
            <span className="font-display text-[23px] font-extrabold leading-none tracking-[-0.05em]">
              VOLTA<span className="text-lime">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-paper/60">
            La boutique des produits digitaux au Maroc. Top-ups gaming, abonnements, cartes cadeaux et outils IA —
            livrés en quelques minutes, payés en dirhams.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-3 py-2 text-[12px] transition-colors hover:border-lime hover:text-lime"
            >
              <Whatsapp size={14} /> WhatsApp
            </a>
            <a
              href="https://t.me/voltastore"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-3 py-2 text-[12px] transition-colors hover:border-lime hover:text-lime"
            >
              <Telegram size={14} /> Telegram
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition-colors hover:border-lime hover:text-lime"
              aria-label="Instagram"
            >
              <Instagram size={15} />
            </a>
          </div>
        </div>

        <div>
          <p className="label text-paper/40">Boutique</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-paper/70">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/boutique?cat=${c.id}`} className="transition-colors hover:text-lime">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label text-paper/40">Aide</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-paper/70">
            {helpLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label text-paper/40">Reste dans la boucle</p>
          <p className="mt-4 text-[13.5px] text-paper/60">
            Restocks, promos et bons plans : un email par semaine max.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              pushToast('Inscription enregistrée', 'On vous enverra les prochains restocks.')
              setEmail('')
            }}
            className="mt-4 flex overflow-hidden rounded-full border border-paper/25 focus-within:border-lime"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[13px] text-paper outline-none placeholder:text-paper/35"
            />
            <button
              type="submit"
              className="grid w-11 shrink-0 place-items-center bg-lime text-ink transition-colors hover:bg-white"
              aria-label="S’inscrire"
            >
              <ArrowUpRight size={17} />
            </button>
          </form>

          <p className="mt-5 label text-paper/40">Paiement</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['CMI', 'VISA', 'Mastercard', 'Cash Plus', 'USDT'].map((method) => (
              <span
                key={method}
                className="rounded-md border border-paper/20 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-paper/60"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-paper/12">
        <div className="shell flex flex-col gap-3 py-5 text-[11.5px] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VOLTA Digital SARL — Casablanca, Maroc.</p>
          <p className="font-mono uppercase tracking-[0.12em]">
            Maquette de démonstration · produits, prix et marques à titre d’exemple
          </p>
        </div>
      </div>
    </footer>
  )
}
