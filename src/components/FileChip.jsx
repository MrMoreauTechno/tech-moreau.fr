const ICON = { pdf: '📕', pptx: '📊', docx: '📝', xlsx: '📈', html: '🎮', png: '🖼', jpg: '🖼', mp4: '🎬', json: '🧩', zip: '🗜' }
const size = (b) => b > 1e6 ? (b / 1e6).toFixed(1) + ' Mo' : Math.max(1, Math.round(b / 1e3)) + ' Ko'
export default function FileChip({ f, onPreview }) {
  const label = f.name.replace(/^Seq \d+ - \dem - /, '')
  const body = <><span className="ico">{ICON[f.ext] || '📄'}</span><span className="fl"><b>{label}</b><small>{f.sub ? f.sub + ' · ' : ''}{f.ext.toUpperCase()} · {size(f.size)}</small></span></>
  if (!f.url) return <div className="file off" title="Non publié en ligne (corrigé/évaluation ou fichier lourd) : disponible sur demande">{body}</div>
  return <a className="file" href={f.url} target="_blank" rel="noreferrer" download={['html', 'pdf', 'png', 'jpg', 'mp4'].includes(f.ext) ? undefined : ''}>{body}</a>
}
