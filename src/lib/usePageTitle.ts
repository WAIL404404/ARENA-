import { useEffect } from 'react'

const BASE = 'VOLTA — Produits digitaux, livrés en un éclair'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · VOLTA` : BASE
    return () => {
      document.title = BASE
    }
  }, [title])
}
