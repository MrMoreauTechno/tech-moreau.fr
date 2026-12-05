import { useEffect } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useHashPage, useStored } from './hooks.js'
import Nav from './components/Nav.jsx'
import Accueil from './pages/Accueil.jsx'
import Cours from './pages/Cours.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Prof from './pages/Prof.jsx'
import Readme from './pages/Readme.jsx'

const VIEWS = { accueil: Accueil, cours: Cours, portfolio: Portfolio, prof: Prof, readme: Readme }

export default function App() {
  const page = useHashPage()
  const [theme, setTheme] = useStored('theme', null)
  const [eleve, setEleve] = useStored('eleve', false)
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => {
    const r = document.documentElement
    theme ? (r.dataset.theme = theme) : delete r.dataset.theme
  }, [theme])
  useEffect(() => {
    const f = () => document.documentElement.style.setProperty('--sy', scrollY)
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => { if (eleve && page === 'prof') location.hash = '#/accueil' }, [eleve, page])
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const View = VIEWS[page]
  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
      <Nav page={page} eleve={eleve} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3 }}>
            <View eleve={eleve} />
          </motion.div>
        </AnimatePresence>
      </main>
      <div className="fab">
        <button type="button" onClick={() => setEleve(!eleve)} aria-pressed={eleve}>{eleve ? '🎓 Mode élève : activé' : '🎓 Mode élève'}</button>
        <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')}>{dark ? '☀️' : '🌙'} Thème</button>
      </div>
    </>
  )
}
