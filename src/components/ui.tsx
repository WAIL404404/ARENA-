import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Chevron, Star } from './Icons'

export function Stars({ value, size = 12, showValue = true }: { value: number; size?: number; showValue?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="flex items-center gap-[1px]">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={size} className={i < Math.round(value) ? 'text-ink' : 'text-ink/20'} />
        ))}
      </span>
      {showValue && <span className="font-mono text-[10.5px] text-ink/55">{value.toFixed(1)}</span>}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  className = '',
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: string
  action?: { label: string; to: string }
  className?: string
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div className="max-w-2xl">
        <p className="label flex items-center gap-2 text-ink/45">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" />
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[0.95] tracking-[-0.035em]">
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-ink/55">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="group inline-flex items-center gap-2 border-b-2 border-ink pb-1 text-[13px] font-semibold transition-colors hover:text-coral hover:border-coral"
        >
          {action.label}
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  )
}

export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)

  return (
    <div className="divide-y divide-ink/12 border-y border-ink/12">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-4 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="flex gap-3">
                <span className="mt-0.5 font-mono text-[10px] text-ink/35">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[14.5px] font-semibold leading-snug">{item.q}</span>
              </span>
              <span
                className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink/25 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 bg-ink text-paper' : ''
                }`}
              >
                <Chevron size={13} />
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ${
                isOpen ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <p className="min-h-0 pl-8 pr-10 text-[13.5px] leading-relaxed text-ink/60">{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Sticker({
  children,
  className = '',
  rotate = -6,
}: {
  children: ReactNode
  className?: string
  rotate?: number
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] shadow-hard-sm ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  )
}
