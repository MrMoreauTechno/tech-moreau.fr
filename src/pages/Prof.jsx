import { useState } from 'react'
import { motion } from 'framer-motion'
import catalog from '../data/catalog.json'
import FileChip from '../components/FileChip.jsx'

// ⚠ Verrou d'interface UNIQUEMENT : il masque la liste, il ne protège rien.
// Les fichiers sensibles (corrigés, évaluations) ne sont PAS publiés avec le site.
const CODE = 'prof'
export default function Prof() {
  const [ok, setOk] = useState(() => sessionStorage.getItem('prof') === '1')
  const [v, setV] = useState('')
  const [err, setErr] = useState(false)
  const submit = (e) => { e.preventDefault(); if (v === CODE) { sessionStorage.setItem('prof', '1'); setOk(true) } else { setErr(true); setTimeout(() => setErr(false), 500) } }
  if (!ok) return (
    <div className="card lock">
      <div className="lock-ico">🔒</div><h2>Espace prof</h2>
      <form onSubmit={submit}>
        <motion.input animate={err ? { x: [0, -10, 10, -6, 6, 0] } : {}} type="password" value={v} onChange={(e) => setV(e.target.value)} placeholder="Code" aria-label="Code" />
        <button className="btn" type="submit">Entrer</button>
      </form>
    </div>)
  const rows = catalog.levels.flatMap((l) => l.sequences.map((s) => [l, s, Object.values(s.groups).flat().filter((f) => f.prof)])).filter(([, , f]) => f.length)
  return (
    <div className="card">
      <h2>Espace prof</h2>
      <p className="note">Corrigés et évaluations : volontairement non mis en ligne. Un mot de passe côté navigateur n'est pas une vraie protection (le code est lisible dans la page). Récupère ces fichiers dans ton dossier de travail.</p>
      {rows.map(([l, s, fs]) => (
        <div className="seq" key={l.id + s.number}>
          <div className="seq-head static"><span className="badge">{l.label} · S{s.number}</span><b>{s.title}</b></div>
          <div className="files">{fs.map((f) => <FileChip key={f.name + f.ext} f={f} />)}</div>
        </div>))}
    </div>)
}
