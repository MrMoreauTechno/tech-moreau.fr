import Reveal from '../components/Reveal.jsx'
export default function Readme() {
  return (
    <>
      <Reveal className="card flow"><h2>L'idée du site</h2><div className="body">
        <p>Ce site est mon espace personnel. Il réunit trois choses au même endroit : mon parcours, mes projets et les cours de technologie que je crée.</p>
        <p>Je viens de l'informatique (support, sécurité IT, RGPD) et je suis aujourd'hui professeur de technologie en collège. Je prépare le CAPET et je veux partager ce que je construis en chemin.</p></div></Reveal>
      <Reveal className="card flow"><h2>Pour qui ?</h2><div className="body">
        <p>Surtout pour les jeunes enseignants de technologie, qui débutent souvent sans séquences toutes prêtes. Les cours et les infographies sont là pour leur faire gagner du temps.</p>
        <p>Mais aussi pour toute personne qui veut mieux connaître mon parcours : collègues, équipe éducative, futurs employeurs.</p></div></Reveal>
      <Reveal className="card flow"><h2>Les pages</h2><div className="body">
        <div className="item"><h3>Accueil</h3><p>La porte d'entrée et mon CV dévoilé au scroll.</p></div>
        <div className="item"><h3>Cours</h3><p>Toutes les séquences, de la 6e à la 3e, classées par niveau, séquence puis type de document.</p></div>
        <div className="item"><h3>Portfolio</h3><p>Les projets que j'ai réalisés.</p></div>
        <div className="item"><h3>Espace prof</h3><p>Corrigés et évaluations (non publiés en ligne).</p></div></div></Reveal>
      <Reveal className="card flow"><h2>Contact</h2><div className="body">
        <p>Une question, une remarque ou une idée de cours à partager ? Écris-moi : <a href="mailto:testlucas97@gmail.com">testlucas97@gmail.com</a></p></div></Reveal>
    </>
  )
}
