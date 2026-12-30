import test from 'node:test'
import assert from 'node:assert/strict'
import { today, shift, daysBetween } from '../shared/calendar.js'

test('the revision day changes at midnight in India', () => {
  assert.equal(today(new Date('2026-01-01T18:29:59Z')), '2026-01-01')
  assert.equal(today(new Date('2026-01-01T18:30:00Z')), '2026-01-02')
})
test('date shifts cross leap days and year boundaries', () => {
  assert.equal(shift('2024-03-01', -1), '2024-02-29')
  assert.equal(shift('2026-12-31', 1), '2027-01-01')
  assert.equal(daysBetween('2024-02-28', '2024-03-01'), 2)
})
