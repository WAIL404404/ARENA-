import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { categories, products } from '../data/catalog'
import { money } from '../lib/format'
import { useCart } from '../lib/cart'
import { Bolt, Cart, Close, Menu, Search, Telegram, Whatsapp } from './Icons'
import { accentHex } from './ProductCover'
import { Marquee } from './Marquee'

const navLinks = [
  { to: '/boutique', label: 'Boutique' },
  { to: '/boutique?cat=gaming', label: 'Gaming' },
  { to: '/boutique?cat=abonnements', label: 'Abonnements' },
  { to: '/boutique?cat=cartes', label: 'Cartes' },
  { to: '/boutique?cat=ia', label: 'IA' },
  { to: '/support', label: 'Support' },
]

const ticker = [
  'Livraison instantanée 24/7',
  'Paiement CMI · Cash Plus · USDT',
  'Support WhatsApp en darija',
  'Garantie remplacement 24h',
  'Codes officiels vérifiés',
]

export function Header() {
  const { count, setDrawerOpen } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (to: string) => {
    const [path, query] = to.split('?')
    if (location.pathname !== path) return false
    const have = new URLSearchParams(location.search)
    if (!query) {
      return path === '/boutique' ? !have.get('cat') : true
    }
    const want = new URLSearchParams(query)
    return [...want.entries()].every(([key, value]) => have.get(key) === value)
  }

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        const target = e.target as HTMLElement
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <div className="border-b-2 border-ink bg-ink text-lime">
        <Marquee className="py-1.5">
          {ticker.map((item) => (
            <span key={item} className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
              <Bolt size={11} className="shrink-0" />
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/90 backdrop-blur-md">
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="VOLTA, accueil">
            <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink bg-lime shadow-hard-sm transition-transform group-hover:-rotate-6">
              <Bolt size={18} />
            </span>
            <span className="font-display text-[23px] font-extrabold leading-none tracking-[-0.05em]">
              VOLTA<span className="text-coral">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive(link.to) ? 'bg-ink text-paper' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-ink/20 px-3.5 py-2.5 text-[12.5px] text-ink/45 transition-colors hover:border-ink hover:text-ink md:flex"
            >
              <Search size={15} />
              Rechercher
              <kbd className="ml-2 rounded border border-ink/20 px-1.5 py-0.5 font-mono text-[9px] text-ink/40">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 md:hidden"
              aria-label="Rechercher"
            >
              <Search size={17} />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-3.5 py-2.5 text-paper transition-transform active:translate-y-[1px] sm:px-4"
              aria-label={`Panier, ${count} article${count === 1 ? '' : 's'}`}
            >
              <Cart size={16} />
              <span className="hidden text-[12.5px] font-semibold sm:inline">Panier</span>
              <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-lime px-1 font-mono text-[10px] font-bold text-ink">
                {count}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 lg:hidden"
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <Close size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-ink/15 bg-paper lg:hidden">
            <div className="shell grid gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-lg px-3 py-2.5 font-display text-lg font-semibold hover:bg-ink/5"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex gap-2 border-t border-ink/10 pt-3">
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-2 text-[12px]"
                >
                  <Whatsapp size={14} /> WhatsApp
                </a>
                <a
                  href="https://t.me/voltastore"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-2 text-[12px]"
                >
                  <Telegram size={14} /> Telegram
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  )
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const pool = q
      ? products.filter((p) =>
          `${p.name} ${p.brand} ${p.tagline} ${p.category}`.toLowerCase().includes(q),
        )
      : products.filter((p) => p.featured)
    return pool.slice(0, 7)
  }, [query])

  const go = (to: string) => {
    onClose()
    navigate(to)
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        aria-label="Fermer la recherche"
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-[20px] border-2 border-ink bg-paper shadow-hard-lg animate-pop-in">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            go(`/boutique?q=${encodeURIComponent(query)}`)
          }}
          className="flex items-center gap-3 border-b border-ink/15 px-4 py-3.5"
        >
          <Search size={18} className="shrink-0 text-ink/50" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Free Fire, Netflix, ChatGPT, carte PSN…"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink/35"
          />
          <button type="button" onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/5">
            <Close size={16} />
          </button>
        </form>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
            {query ? `${results.length} résultat${results.length === 1 ? '' : 's'}` : 'Les plus demandés'}
          </p>
          {results.length === 0 && (
            <div className="px-3 py-8 text-center text-sm text-ink/50">
              Rien trouvé pour « {query} ». Essayez « Netflix » ou « diamants ».
            </div>
          )}
          {results.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(`/produit/${p.slug}`)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-ink/5"
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-ink/20 font-display text-[13px] font-bold"
                style={{ backgroundColor: accentHex[p.accent] }}
              >
                {p.glyph}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold">{p.name}</span>
                <span className="block truncate font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40">
                  {categories.find((c) => c.id === p.category)?.name}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[12px]">{money(p.options[0].values[0].price ?? 0)}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ink/15 bg-bone/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
          <span>Entrée pour tout voir</span>
          <span>Esc pour fermer</span>
        </div>
      </div>
    </div>
  )
}
