import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion'
import catalog from '../data/catalog.json'
import Search from '../components/Search.jsx'
import FileChip from '../components/FileChip.jsx'
import Gallery from '../components/Gallery.jsx'

const TYPES = ['Fiche séquence', 'Cours', 'Activités', 'Évaluations', 'Ressources visuelles', 'Vidéos']
const TI = { 'Fiche séquence': '🗂', Cours: '📊', Activités: '🎮', Évaluations: '✅', 'Ressources visuelles': '🖼', Vidéos: '🎬' }
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const shortTitle = (t) => t.replace(/\s*\(.*\)\s*$/, '')

function Chapter({ lvl, seq, eleve, onClose }) {
  const [type, setType] = useState('Tous')
  const [q, setQ] = useState('')
  useEffect(() => { const f = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', f); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', f); document.body.style.overflow = '' } }, [onClose])
  const nq = norm(q.trim())
  const groups = TYPES.map((t) => [t, (seq.groups[t] || []).filter((f) => !(eleve && f.prof) && (!nq || norm(f.name + f.sub).includes(nq)))])
    .filter(([t, fs]) => fs.length && (type === 'Tous' || type === t))
  const avail = TYPES.filter((t) => (seq.groups[t] || []).some((f) => !(eleve && f.prof)))
  return createPortal(
    <motion.div className="chapter" layoutId={`ch-${lvl.id}-${seq.number}`} transition={{ type: 'spring', stiffness: 170, damping: 24 }} style={{ borderRadius: 0 }}>
      <motion.div className="chapter-in dive" initial={{ opacity: 0, z: -500, rotateX: 10 }} animate={{ opacity: 1, z: 0, rotateX: 0 }} transition={{ delay: .2, duration: .7, ease: [.16, 1, .3, 1] }}>
        <button className="back" onClick={onClose}>← Retour aux chapitres ({lvl.label})</button>
        <span className="badge big">{lvl.label} · Chapitre {seq.number}</span>
        <h2 className="ch-title">{seq.title}</h2>
        <Search value={q} onChange={setQ} placeholder="Chercher dans ce chapitre…" />
        <div className="chips">
          {['Tous', ...avail].map((t) => <button key={t} className={'chip' + (type === t ? ' on' : '')} onClick={() => setType(t)}>{TI[t] || '✨'} {t}</button>)}
        </div>
        {groups.map(([t, fs], gi) => (
          <motion.section className="folder" key={t} initial={{ opacity: 0, z: -250 }} animate={{ opacity: 1, z: 0 }} transition={{ delay: .4 + gi * .09, duration: .55, ease: [.16, 1, .3, 1] }}>
            <h3><span>{TI[t]}</span> {t} <small>{fs.length}</small></h3>
            <div className="files">{fs.map((f) => <FileChip key={f.name + f.ext} f={f} />)}</div>
          </motion.section>))}
        {!groups.length && <p className="no-result">Aucun document.</p>}
      </motion.div>
    </motion.div>, document.body)
}

export default function Cours({ eleve }) {
  const levels = [...catalog.levels].sort((a, b) => parseInt(a.id) - parseInt(b.id))
  const [lvlId, setLvlId] = useState('6em')
  const [openSeq, setOpenSeq] = useState(null)
  const [q, setQ] = useState('')
  const [gal, setGal] = useState(false)
  const lvl = levels.find((l) => l.id === lvlId) || levels[0]
  const nq = norm(q.trim())
  const nFiles = (s) => Object.values(s.groups).flat().filter((f) => !(eleve && f.prof)).length
  const seqs = useMemo(() => lvl.sequences.filter((s) => !nq || norm(s.title + Object.values(s.groups).flat().map((f) => f.name).join(' ')).includes(nq)), [lvl, nq])
  const cur = openSeq && lvl.sequences.find((s) => s.number === openSeq)
  return (
    <motion.div className="cours-page dive" initial={{ opacity: 0, z: -700 }} animate={{ opacity: 1, z: 0 }} transition={{ duration: .7, ease: [.16, 1, .3, 1] }}>
      <h2 className="page-title">Cours</h2>
      <p className="lead">Choisis un niveau, puis un chapitre : tu entres dans son dossier.</p>
      <Search value={q} onChange={setQ} placeholder="Rechercher un chapitre ou un document…" />
      <div className="levels">
        {levels.map((l) => (
          <button key={l.id} aria-pressed={lvlId === l.id} className="level" onClick={() => { setLvlId(l.id); setOpenSeq(null) }}>
            {lvlId === l.id && <motion.span layoutId="lvl" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="lv-n">{l.label}</span><small>{l.sequences.length} chapitre{l.sequences.length > 1 ? 's' : ''}</small>
          </button>))}
      </div>
      <LayoutGroup>
        <AnimatePresence mode="wait">
          <motion.div key={lvlId} className="ch-grid" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .25 }}>
            {seqs.map((s, i) => (
              <motion.button key={s.number} className="ch-card" layoutId={`ch-${lvl.id}-${s.number}`} onClick={() => setOpenSeq(s.number)}
                initial={{ opacity: 0, z: -400, rotateX: 14 }} animate={{ opacity: openSeq === s.number ? 0 : 1, z: 0, rotateX: 0 }} transition={{ delay: i * .08, duration: .6, ease: [.16, 1, .3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }} whileTap={{ scale: .97 }} style={{ borderRadius: 28 }}>
                <span className="folder-ico">📁</span>
                <span className="badge">Chapitre {s.number}</span>
                <b>{shortTitle(s.title)}</b>
                <span className="mini">{TYPES.filter((t) => s.groups[t]?.some((f) => !(eleve && f.prof))).map((t) => <i key={t} title={t}>{TI[t]} {s.groups[t].filter((f) => !(eleve && f.prof)).length}</i>)}</span>
                <small>{nFiles(s)} documents · Ouvrir →</small>
              </motion.button>))}
          </motion.div>
        </AnimatePresence>
        {!seqs.length && <p className="no-result">Aucun chapitre ne correspond.</p>}
        <AnimatePresence>{cur && <Chapter key="chapter" lvl={lvl} seq={cur} eleve={eleve} onClose={() => setOpenSeq(null)} />}</AnimatePresence>
      </LayoutGroup>
      <p style={{ marginTop: '2rem' }}><button type="button" className="btn ghost" onClick={() => setGal(true)}>🖼 Infographies « L'ordinateur »</button></p>
      <Gallery open={gal} onClose={() => setGal(false)} title="Infographie : l'ordinateur" images={['img/infographie-1.jpg', 'img/infographie-2.jpg']} />
    </motion.div>
  )
}
