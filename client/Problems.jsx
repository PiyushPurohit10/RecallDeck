import { ArrowRight, Pencil, Trash2 } from 'lucide-react'
import { daysBetween } from '../shared/calendar.js'

export function Problems({ cards, day, open }) {
  return <div className="problems">{cards.map(c => {
    const delta = daysBetween(day, c.due)
    const label = delta < 0 ? -delta + 'd overdue' : delta === 0 ? 'Today' :
      delta === 1 ? 'Tomorrow' : 'In ' + delta + ' days'
    return <article key={c.id}>
      <div className="name"><button onClick={() => open('review', c)}>{c.title}</button>
        <small>{c.topic} · {c.reviews} {c.reviews === 1 ? 'review' : 'reviews'}</small></div>
      <span className={'tag ' + c.level}>{c.level}</span>
      <time dateTime={c.due} title={c.due}>{label}</time>
      <div className="tools">
        <button className="icon" onClick={() => open('edit', c)} aria-label={'Edit ' + c.title}><Pencil /></button>
        <button className="icon" onClick={() => open('remove', c)} aria-label={'Delete ' + c.title}><Trash2 /></button>
        <button className="icon forward" onClick={() => open('review', c)} aria-label={'Review ' + c.title}><ArrowRight /></button>
      </div>
    </article>
  })}</div>
}
