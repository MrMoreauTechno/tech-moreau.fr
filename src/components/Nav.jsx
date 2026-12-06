import { motion } from 'framer-motion'
const TABS = [['accueil', 'Accueil'], ['cours', 'Cours'], ['portfolio', 'Portfolio'], ['prof', 'Espace prof 🔒'], ['readme', 'Read me'], ...(import.meta.env.DEV ? [['test', 'Test 🧪']] : [])]
export default function Nav({ page, eleve }) {
  return (
    <header>
      <nav aria-label="Navigation principale">
        {TABS.filter(([id]) => !(eleve && id === 'prof')).map(([id, label]) => (
          <a key={id} href={`#/${id}`} aria-current={page === id ? 'page' : undefined}>
            {page === id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  )
}
