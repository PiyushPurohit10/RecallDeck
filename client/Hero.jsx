import { ArrowRight, Plus } from 'lucide-react'
export function Hero({ stats, count, start, add, examples, busy }) {
  const newDeck = !count
  const title = newDeck ? 'Your first review' : stats.due ?
    stats.due + (stats.due === 1 ? ' problem due' : ' problems due') : 'All caught up'
  return <section className="hero">
    <div>
      <small>DAILY PRACTICE</small>
      <h1>{title}</h1>
      <p>{newDeck ? 'Add a problem or try five DSA examples.' : stats.due ?
        'Recall the approach, check your notes, then rate it.' : 'Your next reviews are scheduled.'}</p>
      <div className="actions">
        {newDeck ? <><button className="primary" onClick={examples} disabled={busy}>
          Try sample deck <ArrowRight /></button><button onClick={add}>Add your own</button></> :
          stats.due ? <button className="primary" onClick={start}>Start review <ArrowRight /></button> :
          <button className="primary" onClick={add}><Plus /> Add problem</button>}
      </div>
    </div>
    <svg className="deck-art" viewBox="0 0 280 200" aria-hidden="true">
      <g stroke="#21221f" strokeWidth="3">
        <rect x="52" y="40" width="144" height="134" rx="14" fill="#a79bea" transform="rotate(-18 124 107)" />
        <rect x="75" y="32" width="144" height="134" rx="14" fill="#ff7948" transform="rotate(-4 147 99)" />
        <g transform="rotate(12 159 92)"><rect x="88" y="22" width="144" height="134" rx="14" fill="#fffdf5"/>
          <path d="M89 49H231M109 35h5m9 0h5m9 0h5" strokeLinecap="round"/>
          <path d="m141 82-21 17 21 17m37-34 21 17-21 17m-10-46-17 58"
            fill="none" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"/>
        </g>
        <path fill="#ffe67a" d="M49 9Q50 35 73 37Q51 40 48 64Q46 41 24 37Q46 35 49 9Z"/>
        <path fill="#ffe67a" d="M233 133Q235 157 256 158Q235 161 232 183Q230 162 210 158Q231 157 233 133Z"/>
      </g>
    </svg>
  </section>
}
