import { randomBytes } from 'node:crypto'
import assert from 'node:assert/strict'
const base = process.env.APP_URL || 'http://127.0.0.1:3000'
const token = randomBytes(32).toString('hex')

async function send(path, method = 'GET', body) {
  const response = await fetch(base + '/api' + path, {
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    method, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000)
  })
  assert.ok(response.ok, path + ' returned ' + response.status)
  return response.json()
}
const created = await send('/cards', 'POST', {
  title: 'Test problem', topic: 'Arrays', level: 'Easy', version: 0
})
const path = '/cards/' + created.cards[0].id
await send(path + '/reviews', 'POST', { version: 1, rating: 'Good' })
const refreshed = await send('/deck')
assert.equal(refreshed.cards[0].gap, 3)
assert.equal(refreshed.cards[0].history.length, 1)
const empty = await send(path, 'DELETE', { version: 2 })
assert.equal(empty.cards.length, 0)
console.log('HTTP create, grade, read and remove passed')
