import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import catalog from '../data/catalog.json'
import Search from '../components/Search.jsx'
import FileChip from '../components/FileChip.jsx'
import Gallery from '../components/Gallery.jsx'

const TYPES = ['Fiche séquence', 'Cours', 'Activités', 'Évaluations', 'Ressources visuelles', 'Vidéos']
const TYPE_ICON = { 'Fiche séquence': '🗂', Cours: '📊', Activités: '🎮', Évaluations: '✅', 'Ressources visuelles': '🖼', Vidéos: '🎬' }
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function Cours({ eleve }) {
  const levels = [...catalog.levels].sort((a, b) => parseInt(a.id) - parseInt(b.id))
  const [lvl, setLvl] = useState(levels.find((l) => l.id === '5em')?.id || levels[0].id)
  const [type, setType] = useState('Tous')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState({})
  const [gal, setGal] = useState(false)
  const level = levels.find((l) => l.id === lvl)
  const nq = norm(q.trim())
  const filter = (files) => files.filter((f) => !(eleve && f.prof) && (!nq || norm(f.name + ' ' + f.sub).includes(nq)))
  const view = useMemo(() => level.sequences.map((s) => ({
    ...s, groups: TYPES.map((t) => [t, filter(s.groups[t] || [])]).filter(([t, fs]) => fs.length && (type === 'Tous' || type === t)),
  })).filter((s) => s.groups.length), [level, nq, type, eleve])
  const count = (l) => l.sequences.reduce((a, s) => a + Object.values(s.groups).flat().filter((f) => !(eleve && f.prof)).length, 0)
  const isOpen = (k) => nq ? true : open[k] ?? false

  return (
    <div className="card">
      <h2>Cours</h2>
      <p>Toutes mes séquences, de la 6e à la 3e : niveau, séquence, puis type de document. Libres à réutiliser et adapter.</p>
      <Search value={q} onChange={setQ} placeholder="Rechercher un cours, une activité…" />
      <div className="tabs" role="tablist">
        {levels.map((l) => (
          <button key={l.id} role="tab" aria-selected={lvl === l.id} onClick={() => setLvl(l.id)} className="tab">
            {lvl === l.id && <motion.span layoutId="lvl" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{l.label} <small>{count(l)}</small></span>
          </button>))}
      </div>
      <div className="chips">
        {['Tous', ...TYPES].map((t) => <button key={t} className={'chip' + (type === t ? ' on' : '')} onClick={() => setType(t)}>{TYPE_ICON[t] || '✨'} {t}</button>)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={lvl + type} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: .25 }}>
          {view.map((s) => {
            const k = lvl + s.number
            const total = s.groups.reduce((a, [, f]) => a + f.length, 0)
            return (
              <div className="seq" key={k}>
                <button className="seq-head" aria-expanded={isOpen(k)} onClick={() => setOpen({ ...open, [k]: !isOpen(k) })}>
                  <span className="badge">Séquence {s.number}</span><b>{s.title}</b><small>{total} doc.</small>
                  <motion.span animate={{ rotate: isOpen(k) ? 180 : 0 }} className="chev">⌄</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen(k) && (
                    <motion.div className="seq-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35 }}>
                      {s.groups.map(([t, fs]) => (
                        <div className="grp" key={t}>
                          <h4>{TYPE_ICON[t]} {t}</h4>
                          <div className="files">{fs.map((f, i) => (
                            <motion.div key={f.name + f.ext} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .03 }}><FileChip f={f} /></motion.div>))}</div>
                        </div>))}
                    </motion.div>)}
                </AnimatePresence>
              </div>)
          })}
          {!view.length && <p className="no-result">Aucun document ne correspond.</p>}
        </motion.div>
      </AnimatePresence>
      <p><button type="button" className="btn ghost" onClick={() => setGal(true)}>🖼 Infographies « L'ordinateur »</button></p>
      <Gallery open={gal} onClose={() => setGal(false)} title="Infographie : l'ordinateur" images={['img/infographie-1.jpg', 'img/infographie-2.jpg']} />
    </div>
  )
}
