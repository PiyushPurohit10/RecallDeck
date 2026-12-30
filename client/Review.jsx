import { useState } from 'react'
import { ArrowUpRight, Lightbulb } from 'lucide-react'
import { interval, ratings } from '../shared/review.js'

export function Review({ card, grade, busy }) {
  const [reveal, setReveal] = useState(false)
  return <section className="review">
    <span className={'tag ' + card.level}>{card.level}</span> <small>{card.topic}</small>
    <h2>{card.title}</h2>
    {card.link && <a href={card.link} target="_blank" rel="noreferrer">
      Open practice problem <ArrowUpRight /></a>}
    <p>Explain your approach and its complexity before checking your notes.</p>
    {card.hint && <details><summary><Lightbulb /> Show hint</summary><p>{card.hint}</p></details>}
    {!reveal ? <button className="primary wide" onClick={() => setReveal(true)}>Reveal solution</button> :
      <><pre>{card.notes || 'No notes yet. Rate how confidently you solved the problem.'}</pre>
        <h3>How did it go?</h3>
        <div className="grades">{ratings.map(r => {
          const gap = interval(card.gap, r)
          return <button key={r} onClick={() => grade(r)} disabled={busy}>
            {r}<small>{gap} {gap === 1 ? 'day' : 'days'}</small></button>
        })}</div></>}
  </section>
}
