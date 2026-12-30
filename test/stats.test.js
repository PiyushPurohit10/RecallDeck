import test from 'node:test'
import assert from 'node:assert/strict'
import { summarize } from '../shared/stats.js'
test('accuracy excludes old reviews and handles empty histories', () => {
  const day = '2026-01-02'
  assert.equal(summarize([], day).accuracy, null)
  const report = summarize([{ due: '2025-12-30', history: [
    { date: '2025-12-26', rating: 'Hard' }, { date: '2025-12-27', rating: 'Easy' },
    { date: day, rating: 'Again' }
  ] }], day)
  assert.equal(report.accuracy, 50)
  assert.equal(report.total, 2)
  assert.equal(report.today, 1)
  assert.equal(report.due, 1)
  assert.equal(report.future.length, 7)
})
