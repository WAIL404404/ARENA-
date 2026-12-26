export const CURRENCY = 'DH'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
const nf2 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })

export function money(value: number, opts: { decimals?: boolean } = {}) {
  const n = opts.decimals ? nf2.format(value) : nf.format(Math.round(value))
  return `${n} ${CURRENCY}`
}

export function compact(value: number) {
  if (value >= 1000) {
    const v = value / 1000
    return `${nf2.format(Math.round(v * 10) / 10)}k`
  }
  return nf.format(value)
}

export function priceBand(price: number) {
  if (price < 50) return 'moins-50'
  if (price < 150) return '50-150'
  if (price < 400) return '150-400'
  return 'plus-400'
}

export function orderCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `VLT-${out}`
}
