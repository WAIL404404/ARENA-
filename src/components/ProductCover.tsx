import { useId } from 'react'
import { categoryById, type Product } from '../data/catalog'

export const accentHex: Record<Product['accent'], string> = {
  lime: '#D8FB4B',
  violet: '#5A31F4',
  coral: '#FF5A2B',
  sky: '#9ED2FF',
  sun: '#FFC93C',
  ink: '#131109',
}

const darkAccents = new Set<Product['accent']>(['violet', 'coral', 'ink'])

export function isDarkAccent(accent: Product['accent']) {
  return darkAccents.has(accent)
}

function hash(str: string) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 100000
  return h
}

const patterns = ['grid', 'diag', 'dots', 'rings', 'arc'] as const
type Pattern = (typeof patterns)[number]

function PatternArt({ variant, color, id }: { variant: Pattern; color: string; id: string }) {
  if (variant === 'grid') {
    return (
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0V26" fill="none" stroke={color} strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.28" />
      </svg>
    )
  }
  if (variant === 'diag') {
    return (
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="18" stroke={color} strokeWidth="2.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.22" />
      </svg>
    )
  }
  if (variant === 'dots') {
    return (
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2.1" fill={color} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.32" />
      </svg>
    )
  }
  if (variant === 'rings') {
    return (
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke={color} fill="none" strokeWidth="1.4" opacity="0.35">
          <circle cx="88%" cy="18%" r="28%" />
          <circle cx="88%" cy="18%" r="42%" />
          <circle cx="88%" cy="18%" r="58%" />
          <circle cx="88%" cy="18%" r="76%" />
        </g>
      </svg>
    )
  }
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="50%" cy="112%" r="62%" fill={color} opacity="0.22" />
      <circle cx="16%" cy="-18%" r="34%" fill={color} opacity="0.16" />
    </svg>
  )
}

export function ProductCover({
  product,
  variant = 'card',
  className = '',
}: {
  product: Product
  variant?: 'card' | 'hero' | 'mini'
  className?: string
}) {
  const uid = useId().replace(/[:]/g, '')
  const fg = darkAccents.has(product.accent) ? '#F4F0E5' : '#131109'
  const pattern = patterns[hash(product.slug) % patterns.length]
  const category = categoryById[product.category]

  const ratio = variant === 'hero' ? 'aspect-[5/4] sm:aspect-[4/3]' : variant === 'mini' ? 'aspect-square' : 'aspect-[4/3]'
  const glyphSize =
    variant === 'hero'
      ? 'text-[clamp(4.5rem,13vw,9rem)]'
      : variant === 'mini'
        ? 'text-[clamp(1.6rem,4vw,2.4rem)]'
        : 'text-[clamp(3rem,7vw,4.6rem)]'

  return (
    <div
      className={`relative isolate overflow-hidden border-2 border-ink ${
        variant === 'mini' ? 'rounded-xl' : 'rounded-[16px]'
      } ${ratio} ${className}`}
      style={{ backgroundColor: accentHex[product.accent] }}
    >
      <PatternArt variant={pattern} color={fg} id={uid} />

      <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <span
            className="rounded-full border px-2 py-1 font-mono text-[8.5px] uppercase leading-none tracking-[0.14em] sm:text-[9.5px]"
            style={{ color: fg, borderColor: `${fg}55` }}
          >
            {product.brand}
          </span>
          {variant !== 'mini' && product.badge ? (
            <span
              className="rounded-full px-2 py-1 font-mono text-[8.5px] uppercase leading-none tracking-[0.12em] sm:text-[9.5px]"
              style={{ backgroundColor: fg, color: accentHex[product.accent] }}
            >
              {product.badge}
            </span>
          ) : null}
        </div>

        <div className="flex items-end justify-between gap-2">
          <span
            className={`font-display font-extrabold leading-[0.78] tracking-[-0.05em] ${glyphSize}`}
            style={{ color: fg }}
          >
            {product.glyph}
          </span>
          {variant !== 'mini' ? (
            <span
              className="mb-1 shrink-0 font-mono text-[8.5px] uppercase leading-tight tracking-[0.14em] sm:text-[9.5px]"
              style={{ color: fg, opacity: 0.72 }}
            >
              {category?.short}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}
