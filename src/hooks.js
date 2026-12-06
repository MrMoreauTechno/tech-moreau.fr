import { useEffect, useState } from 'react'
export const PAGES = ['accueil', 'cours', 'portfolio', 'prof', 'readme', ...(import.meta.env.DEV ? ['test'] : [])]
export function useHashPage() {
  const read = () => { const h = location.hash.replace(/^#\/?/, '').split('/')[0]; return PAGES.includes(h) ? h : 'accueil' }
  const [page, set] = useState(read)
  useEffect(() => { const f = () => { set(read()); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return page
}
export function useStored(key, init) {
  const [v, set] = useState(() => { try { const s = localStorage.getItem(key); return s === null ? init : JSON.parse(s) } catch { return init } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch {} }, [key, v])
  return [v, set]
}
