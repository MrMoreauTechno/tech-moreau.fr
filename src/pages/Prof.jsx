import catalog from '../data/catalog.json'
import FileChip from '../components/FileChip.jsx'

// ⚠ Verrou d'interface UNIQUEMENT : il masque la liste, il ne protège rien.
// Les fichiers sensibles (corrigés, évaluations) ne sont PAS publiés avec le site.
export default function Prof({ eleve }) {
  if (eleve) return null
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
