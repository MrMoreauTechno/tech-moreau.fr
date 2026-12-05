import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Search from '../components/Search.jsx'
import Tilt from '../components/Tilt.jsx'
// Modifier cette liste pour ajouter tes vrais projets.
const PROJETS = [
  { titre: 'Titre du projet', texte: 'En une phrase : le problème, ta solution et les outils utilisés.' },
  { titre: 'Deuxième projet', texte: 'Projet de licence, personnel ou fait avec des élèves.' },
]
export default function Portfolio() {
  const [q, setQ] = useState('')
  const list = PROJETS.filter((p) => (p.titre + p.texte).toLowerCase().includes(q.toLowerCase().trim()))
  return (
    <div className="card">
      <h2>Portfolio</h2>
      <Search value={q} onChange={setQ} placeholder="Rechercher un projet…" />
      <p className="note">Contenu d'exemple : à remplacer par tes vrais projets (src/pages/Portfolio.jsx).</p>
      <div className="grid">
        <AnimatePresence>{list.map((p) => (
          <motion.div key={p.titre} layout initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}>
            <Tilt className="tile"><span className="badge">Exemple</span><h3>{p.titre}</h3><p>{p.texte}</p></Tilt>
          </motion.div>))}</AnimatePresence>
      </div>
      {!list.length && <p className="no-result">Aucun projet ne correspond à ta recherche.</p>}
    </div>
  )
}
