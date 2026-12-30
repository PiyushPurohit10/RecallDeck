import { shift } from './calendar.js'

export function summarize(cards, day) {
  const history = cards.flatMap(card => card.history)
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = shift(day, i - 6)
    return { date, count: history.filter(r => r.date === date).length }
  })
  const seen = history.filter(r => r.date >= week[0].date && r.date <= day)
  const remembered = seen.filter(r => r.rating === 'Good' || r.rating === 'Easy').length
  const future = week.map((_, i) => {
    const date = shift(day, i)
    return { date, count: cards.filter(c => c.due === date || (!i && c.due < day)).length }
  })
  return { week, future, total: seen.length, today: week[6].count,
    due: future[0].count, accuracy: seen.length ? Math.round(remembered * 100 / seen.length) : null }
}
