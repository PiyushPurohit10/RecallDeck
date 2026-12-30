import test from 'node:test'
import assert from 'node:assert/strict'
import { parseCard } from '../shared/fields.js'

const form = { title: '  Pivot Index ', topic: 'Prefix sums', level: 'Easy' }
test('metadata is trimmed and computed fields are never accepted', () => {
  const card = parseCard({ ...form, owner: 'another', gap: 90, reviews: 8 })
  assert.equal(card.title, 'Pivot Index')
  assert.equal(card.gap, undefined)
  assert.equal(card.owner, undefined)
  assert.equal(card.reviews, undefined)
})
test('invalid forms fail before persistence', () => {
  for (const fields of [{ title: ' ' }, { level: 'Expert' }, { topic: {} },
    { link: 'javascript:alert(0)' }, { link: 'https://a:b@example.org' },
    { notes: 'x'.repeat(3001) }]) {
    assert.throws(() => parseCard({ ...form, ...fields }), RangeError)
  }
})
