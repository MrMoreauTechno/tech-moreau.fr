export default function Search({ value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <svg viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    </div>
  )
}
