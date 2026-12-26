import { useCart } from '../lib/cart'
import { Check, Close } from './Icons'

export function Toasts() {
  const { toasts, dismissToast } = useCart()

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 rounded-2xl border-2 border-ink bg-lime px-3.5 py-3 shadow-hard animate-slide-up"
        >
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper">
            <Check size={12} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold leading-tight">{toast.title}</p>
            {toast.body && <p className="mt-0.5 line-clamp-2 text-[11.5px] text-ink/65">{toast.body}</p>}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="mt-0.5 text-ink/50 hover:text-ink"
            aria-label="Fermer la notification"
          >
            <Close size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
