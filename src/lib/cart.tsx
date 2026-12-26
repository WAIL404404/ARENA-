import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { defaultSelection, priceFor, productBySlug, selectionLabel, type Product } from '../data/catalog'

export type CartLine = {
  key: string
  slug: string
  selection: Record<string, string>
  qty: number
}

export type Toast = { id: number; title: string; body?: string }

type CartValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  add: (product: Product, selection?: Record<string, string>, qty?: number, options?: { openDrawer?: boolean }) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
  toasts: Toast[]
  pushToast: (title: string, body?: string) => void
  dismissToast: (id: number) => void
  lastAddedKey: string | null
}

const CartCtx = createContext<CartValue | null>(null)

const STORAGE_KEY = 'volta.cart.v1'

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLine[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter((line) => line && productBySlug[line.slug] && line.qty > 0)
  } catch {
    return []
  }
}

export function linePrice(line: CartLine) {
  const product = productBySlug[line.slug]
  if (!product) return 0
  return priceFor(product, line.selection)
}

export function lineLabel(line: CartLine) {
  const product = productBySlug[line.slug]
  if (!product) return ''
  return selectionLabel(product, line.selection)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => (typeof window === 'undefined' ? [] : loadLines()))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [lastAddedKey, setLastAddedKey] = useState<string | null>(null)
  const toastId = useRef(1)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage full or blocked — cart stays in memory */
    }
  }, [lines])

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (title: string, body?: string) => {
      const id = toastId.current++
      setToasts((current) => [...current.slice(-2), { id, title, body }])
      window.setTimeout(() => dismissToast(id), 4200)
    },
    [dismissToast],
  )

  const add = useCallback<CartValue['add']>((product, selection, qty = 1, options) => {
    const chosen = selection ?? defaultSelection(product)
    const key = `${product.slug}::${product.options.map((g) => chosen[g.id]).join('|')}`
    setLines((current) => {
      const existing = current.find((line) => line.key === key)
      if (existing) {
        return current.map((line) => (line.key === key ? { ...line, qty: Math.min(99, line.qty + qty) } : line))
      }
      return [...current, { key, slug: product.slug, selection: chosen, qty }]
    })
    setLastAddedKey(key)
    if (options?.openDrawer !== false) setDrawerOpen(true)
  }, [])

  const remove = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key))
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      current
        .map((line) => (line.key === key ? { ...line, qty: Math.max(0, Math.min(99, qty)) } : line))
        .filter((line) => line.qty > 0),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const { count, subtotal } = useMemo(() => {
    let c = 0
    let s = 0
    lines.forEach((line) => {
      c += line.qty
      s += linePrice(line) * line.qty
    })
    return { count: c, subtotal: s }
  }, [lines])

  const value: CartValue = {
    lines,
    count,
    subtotal,
    add,
    remove,
    setQty,
    clear,
    drawerOpen,
    setDrawerOpen,
    toasts,
    pushToast,
    dismissToast,
    lastAddedKey,
  }

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

export const promoCodes: Record<string, { percent: number; label: string }> = {
  VOLTA10: { percent: 10, label: '10% — bienvenue chez VOLTA' },
  DARIJA15: { percent: 15, label: '15% — code communauté Darija' },
  GAMING5: { percent: 5, label: '5% — spécial gaming' },
}
