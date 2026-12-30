import { shift } from './calendar.js'

export const ratings = ['Again', 'Hard', 'Good', 'Easy']

export function interval(previous, rating) {
  if (!ratings.includes(rating)) throw new RangeError('Choose a valid rating.')
  const next = { Again: 1, Hard: Math.max(2, Math.ceil(previous * 1.2)),
    Good: Math.max(3, previous * 2), Easy: Math.max(7, previous * 3) }
  return Math.min(90, next[rating])
}

export function review(card, rating, date) {
  const gap = interval(card.gap, rating)
  const record = { date, rating, gap }
  return { gap, due: shift(date, gap), reviews: card.reviews + 1,
    history: [...card.history, record].slice(-100) }
}
