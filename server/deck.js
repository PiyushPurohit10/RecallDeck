import { randomUUID } from 'node:crypto'
import { parseCard } from '../shared/fields.js'
import { review } from '../shared/review.js'

export const blank = () => ({ version: 0, cards: [] })
export const fault = (status, message) => Object.assign(new Error(message), { status })

export function add(deck, fields, day) {
  if (deck.cards.length >= 250) throw fault(409, 'Deck full. Remove a card before adding another.')
  const card = { ...parseCard(fields), id: randomUUID(), created: day, due: day,
    history: [], reviews: 0, gap: 0 }
  deck.cards.unshift(card)
}

export function modify(deck, id, action, body, day) {
  const index = deck.cards.findIndex(card => card.id === id)
  if (index < 0) throw fault(404, 'Problem not found in this deck.')
  const card = deck.cards[index]
  if (action === 'remove') deck.cards.splice(index, 1)
  else if (action === 'edit') Object.assign(card, parseCard(body))
  else if (action === 'review') Object.assign(card, review(card, body.rating, day))
  else throw fault(400, 'Unknown action.')
}
