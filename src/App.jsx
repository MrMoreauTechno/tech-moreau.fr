import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { PROF_CODE } from './config.js'
import { useHashPage, useStored } from './hooks.js'
import Nav from './components/Nav.jsx'
import Accueil from './pages/Accueil.jsx'
import Cours from './pages/Cours.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Prof from './pages/Prof.jsx'
import Readme from './pages/Readme.jsx'

// Page Test : chargée uniquement en dev, fichier ignoré par git.
const testMods = import.meta.env.DEV ? import.meta.glob('./pages/Test.jsx', { eager: true }) : {}
const Test = Object.values(testMods)[0]?.default

const VIEWS = { accueil: Accueil, cours: Cours, portfolio: Portfolio, prof: Prof, readme: Readme, ...(Test ? { test: Test } : {}) }

export default function App() {
  const page = useHashPage()
  const [theme, setTheme] = useStored('theme', null)
  // Mode élève par défaut ; déverrouillage prof valable pour l'onglet (sessionStorage).
  const [eleve, setEleveS] = useState(() => sessionStorage.getItem('prof') !== '1')
  const [ask, setAsk] = useState(false), [code, setCode] = useState(''), [bad, setBad] = useState(false)
  const lock = () => { sessionStorage.removeItem('prof'); setEleveS(true) }
  const submit = (e) => { e.preventDefault()
    if (code === PROF_CODE) { sessionStorage.setItem('prof', '1'); setEleveS(false); setAsk(false); setCode('') }
    else { setBad(true); setTimeout(() => setBad(false), 500) } }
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
  const View = VIEWS[page] || Accueil
  return (
    <MotionConfig reducedMotion="user">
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
        <button type="button" onClick={() => (eleve ? setAsk(true) : lock())}>{eleve ? '🔒 Accès prof' : '🎓 Repasser en mode élève'}</button>
        <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')}>{dark ? '☀️' : '🌙'} Thème</button>
      </div>
      {ask && (
        <div className="modal" onClick={() => setAsk(false)}>
          <form className="card lock" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
            <h2>Accès prof</h2>
            <motion.input autoFocus animate={bad ? { x: [0, -10, 10, -6, 6, 0] } : {}} type="password" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code" aria-label="Code" />
            <button className="btn" type="submit">Entrer</button>
          </form>
        </div>)}
    </MotionConfig>
  )
}
