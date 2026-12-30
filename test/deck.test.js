import test from 'node:test'
import assert from 'node:assert/strict'
import { blank, add, modify } from '../server/deck.js'

const fields = { title: 'Move Zeroes', topic: 'Arrays', level: 'Easy' }
const day = '2026-01-07'
test('editing a reviewed problem preserves its progress', () => {
  const deck = blank()
  add(deck, fields, day)
  const [card] = deck.cards
  modify(deck, card.id, 'review', { rating: 'Good' }, day)
  modify(deck, card.id, 'edit', { ...fields, notes: 'Keep a write pointer.' }, day)
  assert.equal(card.due, '2026-01-10')
  assert.equal(card.reviews, 1)
  modify(deck, card.id, 'remove')
  assert.equal(deck.cards.length, 0)
  assert.throws(() => modify(deck, card.id, 'remove'), { status: 404 })
})
test('a full deck rejects inserts', () => {
  assert.throws(() => add({ cards: Array(250) }, fields, day), { status: 409 })
})
