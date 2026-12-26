export type OrderItem = {
  slug: string
  name: string
  label: string
  qty: number
  unitPrice: number
}

export type Order = {
  id: string
  createdAt: string
  customer: {
    name: string
    email: string
    phone: string
    city: string
  }
  payment: string
  note?: string
  items: OrderItem[]
  subtotal: number
  discount: number
  total: number
  promo?: string
  status: 'paid'
}

const STORAGE_KEY = 'volta.orders.v1'

function readAll(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Order[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveOrder(order: Order) {
  const all = readAll()
  const next = [order, ...all].slice(0, 30)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    /* ignore quota errors */
  }
}

export function getOrder(id: string): Order | undefined {
  return readAll().find((order) => order.id.toLowerCase() === id.toLowerCase())
}

export const paymentMethods = [
  {
    id: 'cmi',
    label: 'Carte bancaire — CMI',
    hint: 'Visa / Mastercard marocaine · 3D Secure',
    detail: 'Redirection vers la page sécurisée CMI après validation.',
  },
  {
    id: 'cashplus',
    label: 'Cash Plus / Wafacash',
    hint: 'Paiement en agence, frais offerts',
    detail: 'Vous recevez un code de dépôt par WhatsApp, valable 30 minutes.',
  },
  {
    id: 'virement',
    label: 'Virement bancaire',
    hint: 'Attijariwafa · BMCE · CIH',
    detail: 'RIB envoyé par WhatsApp, traitement manuel sous 30 minutes.',
  },
  {
    id: 'usdt',
    label: 'USDT — TRC-20',
    hint: 'Crypto, sans frais',
    detail: 'Adresse de dépôt générée à la validation de la commande.',
  },
]

export const cities = [
  'Casablanca',
  'Rabat',
  'Marrakech',
  'Fès',
  'Tanger',
  'Agadir',
  'Meknès',
  'Oujda',
  'Kénitra',
  'Tétouan',
  'Salé',
  'El Jadida',
  'Nador',
  'Béni Mellal',
  'Autre ville',
]
