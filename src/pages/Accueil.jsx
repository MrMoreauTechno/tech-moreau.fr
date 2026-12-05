import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import { useMemo } from 'react'
import catalog from '../data/catalog.json'

const XP = [
  ['Professeur de technologie contractuel', 'Depuis janvier 2026 · Collège, Eure-et-Loir (28)', "Enseignement de la technologie de la 6e à la 3e."],
  ['Support informatique et sécurité IT', 'Groupe Covéa', "Support informatique auprès des utilisateurs et missions liées à la sécurité des systèmes d'information."],
  ['Technico-commercial en alternance', 'Misterflat Informatique · 1 an', "Conseil et vente en magasin d'informatique. Gestion de la mise en conformité au RGPD et aux réglementations."],
]
const FORM = [
  ['Préparation du CAPET', 'En cours', ''],
  ["Licence concepteur de systèmes d'information", 'Diplôme obtenu en 2024', 'Option cybersécurité et réseaux.'],
  ['BTS SNIR', '2022 – 2023', 'Systèmes numériques, option informatique et réseaux.'],
  ['Baccalauréat scientifique (S)', 'Diplôme obtenu en 2020', ''],
]
const SKILLS = ['Cybersécurité', 'Réseaux', "Conception de systèmes d'information", 'RGPD', 'Support informatique', 'Enseignement de la technologie']

function Section({ title, children }) {
  return <Reveal className="flow"><h2>{title}</h2><div className="body">{children}</div></Reveal>
}
const Items = ({ list }) => list.map(([h, m, p]) => <div className="item" key={h}><h3>{h}</h3><p className="meta">{m}</p>{p && <p>{p}</p>}</div>)

function Counter({ to, label }) {
  return <motion.div className="stat" initial={{ opacity: 0, scale: .8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
    <strong>{to}</strong><span>{label}</span></motion.div>
}

export default function Accueil() {
  const { scrollY } = useScroll()
  const yHero = useTransform(scrollY, [0, 400], [0, -60])
  const op = useTransform(scrollY, [0, 350], [1, 0])
  const stats = useMemo(() => {
    const seqs = catalog.levels.flatMap((l) => l.sequences)
    return { seqs: seqs.length, files: seqs.reduce((a, s) => a + Object.values(s.groups).flat().filter((f) => !f.prof).length, 0) }
  }, [])
  const words = 'Professeur de technologie, passionné de cybersécurité et de réseaux.'.split(' ')
  return (
    <section>
      <motion.div className="hero" style={{ y: yHero, opacity: op }}>
        <motion.div className="avatar" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} whileHover={{ rotate: 8, scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}>LM</motion.div>
        <h1>{'Lucas Moreau'.split('').map((c, i) => <motion.span key={i} style={{ display: 'inline-block', whiteSpace: 'pre' }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 + i * .04, type: 'spring', stiffness: 160, damping: 14 }}>{c}</motion.span>)}</h1>
        <p className="tagline">{words.map((w, i) => <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 + i * .07 }}>{w} </motion.span>)}</p>
        <motion.div className="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          <a className="btn" href="#/cours">Découvrir les cours →</a><a className="btn ghost" href="#/portfolio">Portfolio</a>
        </motion.div>
        <div className="scroll-hint" aria-hidden="true">
          <svg viewBox="0 0 24 24" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7" /></svg><span>En savoir plus</span>
        </div>
      </motion.div>
      <div className="moi-scroll">
        <div className="stats"><Counter to={4} label="niveaux, 6e à 3e" /><Counter to={stats.seqs} label="séquences" /><Counter to={stats.files} label="documents en libre accès" /></div>
        <Section title="À propos">
          <p>Professeur contractuel de technologie, je viens de l'informatique : support, sécurité IT et conformité RGPD. J'enseigne de la 6e à la 3e et je prépare le concours du CAPET.</p>
          <p>Sur ce site, je partage mon parcours, mes projets et des séquences de cours pour aider d'autres jeunes enseignants.</p>
          <p className="meta">Eure-et-Loir · <a href="mailto:testlucas97@gmail.com">testlucas97@gmail.com</a></p>
        </Section>
        <Section title="Expérience"><Items list={XP} /></Section>
        <Section title="Formation"><Items list={FORM} /></Section>
        <Section title="Compétences">
          <ul className="tags">{SKILLS.map((s, i) => <motion.li key={s} initial={{ opacity: 0, scale: .7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ delay: i * .07, type: 'spring' }} whileHover={{ scale: 1.1, y: -3 }}>{s}</motion.li>)}</ul>
        </Section>
      </div>
    </section>
  )
}
