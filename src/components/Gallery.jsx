import { useEffect, useRef } from 'react'
export default function Gallery({ open, onClose, images, title }) {
  const ref = useRef(null)
  useEffect(() => { const d = ref.current; if (!d) return; open && !d.open ? d.showModal() : !open && d.open && d.close() }, [open])
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="dlg-head"><button type="button" onClick={onClose}>✕ Fermer</button></div>
      {images.map((s, i) => <img key={s} src={s} alt={`${title} ${i + 1}`} loading="lazy" />)}
    </dialog>
  )
}
