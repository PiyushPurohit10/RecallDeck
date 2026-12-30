import { randomUUID } from 'node:crypto'
import { parseCard } from '../shared/fields.js'
import { shift } from '../shared/calendar.js'
import { ratings } from '../shared/review.js'
import { fault } from './deck.js'

function check(ok) {
  if (!ok) throw new RangeError('Invalid backup data.')
}
function date(value) {
  check(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && shift(value, 0) === value)
  return value
}

export function restore(deck, cards) {
  if (deck.version !== 0) throw fault(409, 'Refresh to load the existing deck.')
  check(Array.isArray(cards) && cards.length <= 250)
  deck.cards = cards.map(card => {
    const fields = parseCard(card)
    check(Number.isSafeInteger(card.reviews) && card.reviews >= 0)
    check(Number.isInteger(card.gap) && card.gap >= 0 && card.gap <= 90)
    check(Array.isArray(card.history) && card.history.length <= Math.min(card.reviews, 100))
    const history = card.history.map(r => {
      check(r && ratings.includes(r.rating) && Number.isInteger(r.gap) && r.gap > 0 && r.gap <= 90)
      return { date: date(r.date), rating: r.rating, gap: r.gap }
    })
    return { ...fields, id: randomUUID(), created: date(card.created), due: date(card.due),
      reviews: card.reviews, gap: card.gap, history }
  })
}
