// Génère src/data/catalog.json depuis l'arborescence des cours (lecture seule).
// Usage : node scripts/build-catalog.mjs [--src <dossier>] [--copy]
//  --src  dossier contenant 3em/4em/5em/6em (défaut : $COURS_DIR ou ./cours-source)
//  --max-mb <n> taille max publiée (défaut 25)
//  --copy copie les fichiers PUBLICS vers public/cours/ (les fichiers prof ne sont jamais copiés)
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const arg = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null }
const SRC = path.resolve(arg('--src') || process.env.COURS_DIR || 'cours-source')
const COPY = args.includes('--copy')
const OUT = path.resolve('src/data/catalog.json')
const PUB = path.resolve('public/cours')
const MAX = (+arg('--max-mb') || 25) * 1024 * 1024 // au-delà : non publié (lien désactivé)
const LEVELS = ['6em', '5em', '4em', '3em']
const TYPES = { 1: 'Fiche séquence', 2: 'Cours', 3: 'Activités', 4: 'Évaluations', 5: 'Ressources visuelles', 6: 'Vidéos' }
const PROF_RE = /couverture|suivi des compétences|déroulé|synthèse du programme|corrig|barème|évaluation|evaluation|interro|guide de révision|idées d'activités/i

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])

const catalog = { generated: new Date().toISOString(), levels: [] }
let copied = 0, skipped = []
for (const lvl of LEVELS) {
  const ld = path.join(SRC, lvl)
  if (!fs.existsSync(ld)) continue
  const seqs = fs.readdirSync(ld, { withFileTypes: true }).filter((e) => e.isDirectory())
    .map((e) => e.name).sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
  const level = { id: lvl, label: lvl.replace('em', 'e'), sequences: [] }
  for (const s of seqs) {
    const m = s.match(/^S[ée]quence\s+(\d+)\s*-\s*(.+)$/i)
    const seq = { number: m ? +m[1] : 0, title: m ? m[2] : s, groups: {} }
    for (const f of walk(path.join(ld, s))) {
      const rel = path.relative(path.join(ld, s), f).split(path.sep)
      const name = path.basename(f)
      if (name.startsWith('~$') || name.startsWith('.') || /\.txt$/i.test(name)) continue
      const tnum = +(rel[0].match(/^(\d)\s*-/)?.[1] || 0)
      const type = TYPES[tnum] || 'Autres'
      const relPath = [lvl, s, ...rel].join('/')
      const prof = tnum === 4 || (tnum === 1 && !/élève/i.test(name)) || /corrig/i.test(rel.join('/')) || PROF_RE.test(name)
      const ext = path.extname(name).slice(1).toLowerCase()
      const size = fs.statSync(f).size
      const item = {
        name: name.replace(/\.[^.]+$/, ''), ext, size, prof,
        sub: rel.length > 2 ? rel.slice(1, -1).join(' / ') : '',
        url: prof ? null : 'cours/' + relPath.split('/').map(encodeURIComponent).join('/'),
      }
      if (!prof && COPY) {
        if (size > MAX) { skipped.push(relPath); item.url = null }
        else { const to = path.join(PUB, relPath); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(f, to); copied++ }
      }
      ;(seq.groups[type] ||= []).push(item)
    }
    level.sequences.push(seq)
  }
  catalog.levels.push(level)
}
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, JSON.stringify(catalog, null, 1))
const n = catalog.levels.flatMap((l) => l.sequences).reduce((a, s) => a + Object.values(s.groups).flat().length, 0)
console.log(`Catalogue : ${n} fichiers → ${OUT}`)
if (COPY) console.log(`Copiés (publics) : ${copied}`)
skipped.forEach((p) => console.warn('Trop gros, non copié (sur demande) :', p))
