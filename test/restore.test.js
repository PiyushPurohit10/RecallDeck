import test from 'node:test'
import assert from 'node:assert/strict'
import { restore } from '../server/restore.js'
import { blank, modify } from '../server/deck.js'
import { loadExamples } from '../server/examples.js'

test('restored cards get new identities and retain their scheduling data', () => {
  const src = blank(), dest = blank()
  loadExamples(src, '2026-01-01')
  modify(src, src.cards[0].id, 'review', { rating: 'Easy' }, '2026-01-01')
  restore(dest, src.cards)
  assert.notEqual(dest.cards[0].id, src.cards[0].id)
  assert.deepEqual(dest.cards[0].history, src.cards[0].history)
  assert.throws(() => restore({ version: 1 }, src.cards), { status: 409 })
  src.cards[0].due = '2026-02-35'
  assert.throws(() => restore(blank(), src.cards), RangeError)
})
