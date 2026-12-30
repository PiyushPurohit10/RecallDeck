import test from 'node:test'
import assert from 'node:assert/strict'
import { select, topics } from '../shared/queries.js'
const cards = [
  { title: 'B', topic: 'Trees', notes: 'queue', level: 'Hard', due: '2026-02-03' },
  { title: 'A', topic: 'Trees', notes: 'stack', level: 'Easy', due: '2026-02-01' }
]
test('overdue cards remain visible and filter combinations narrow results', () => {
  const due = select(cards, '2026-02-02', { due: true, topic: 'Trees', query: ' STACK ' })
  assert.deepEqual(due, [cards[1]])
  assert.equal(select(cards, '2026-02-02', { due: true, level: 'Hard' }).length, 0)
  assert.deepEqual(topics(cards), ['Trees'])
  assert.equal(select(cards)[0].title, 'A')
  assert.equal(cards[0].title, 'B')
})
