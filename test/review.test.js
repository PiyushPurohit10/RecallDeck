import test from 'node:test'
import assert from 'node:assert/strict'
import { interval, review, ratings } from '../shared/review.js'

test('first review offers four distinct delays', () => {
  assert.deepEqual(ratings.map(r => interval(0, r)), [1, 2, 3, 7])
  assert.throws(() => interval(0, 'unknown'), RangeError)
})
test('a lapse resets spacing without losing the lifetime count', () => {
  const original = { gap: 60, history: Array(100).fill({}), reviews: 500 }
  const patch = review(original, 'Again', '2026-12-31')
  assert.equal(patch.due, '2027-01-01')
  assert.equal(patch.history.length, 100)
  assert.equal(patch.reviews, 501)
  assert.equal(original.gap, 60)
  assert.equal(interval(60, 'Easy'), 90)
})
