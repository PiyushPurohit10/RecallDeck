import test from 'node:test'
import assert from 'node:assert/strict'
import { IncomingMessage, ServerResponse } from 'node:http'
import { PassThrough } from 'node:stream'
import { createApp } from '../server/app.js'
import { memoryStore } from '../server/memory.js'

async function client(t) {
  const app = createApp(memoryStore(), 'memory')
  return async (path, method = 'GET', payload, key = 'a'.repeat(64)) => {
    // Pass real Node request/response objects through Express without opening a socket.
    const socket = new PassThrough()
    const req = new IncomingMessage(socket)
    req.complete = true
    req.method = method
    req.url = path
    const body = Buffer.from(JSON.stringify(payload) ?? '')
    req.headers = { authorization: 'Bearer ' + key, 'content-type': 'application/json',
      'content-length': String(body.length) }
    if (body.length) req.push(body)
    req.push(null)
    const res = new ServerResponse(req)
    return new Promise((resolve, reject) => {
      res.end = data => {
        try { resolve({ status: res.statusCode, data: JSON.parse(String(data)) }) }
        catch (error) { reject(error) }
      }
      app(req, res)
    })
  }
}

test('create, grade, edit, reload, then delete a card', async t => {
  const api = await client(t)
  const form = { title: 'Two Sum', topic: 'Arrays', level: 'Easy' }
  const first = await api('/api/cards', 'POST', { ...form, version: 0 })
  assert.equal(first.status, 201)
  const path = '/api/cards/' + first.data.cards[0].id
  const graded = await api(path + '/reviews', 'POST', { version: 1, rating: 'Good' })
  assert.equal(graded.data.cards[0].gap, 3)
  const edited = await api(path, 'PUT', { ...form, version: 2, topic: 'Hashing' })
  assert.equal(edited.data.cards[0].reviews, 1)
  assert.equal((await api('/api/deck')).data.cards[0].topic, 'Hashing')
  assert.equal((await api(path, 'DELETE', { version: 2 })).status, 409)
  assert.equal((await api(path, 'DELETE', { version: 3 })).data.cards.length, 0)
})

test('a second browser cannot read or modify the first deck', async t => {
  const api = await client(t)
  const first = await api('/api/examples', 'POST', { version: 0 })
  const other = 'b'.repeat(64)
  assert.equal(first.data.cards.length, 5)
  assert.equal((await api('/api/deck', 'GET', undefined, other)).data.cards.length, 0)
  const path = '/api/cards/' + first.data.cards[0].id
  assert.equal((await api(path, 'DELETE', { version: 0 }, other)).status, 404)
  assert.equal((await api('/api/examples', 'POST', { version: 1 })).data.cards.length, 5)
})

test('health and input errors produce predictable status codes', async t => {
  const api = await client(t)
  assert.equal((await api('/health')).data.ok, true)
  assert.equal((await api('/api/deck', 'GET', undefined, 'short')).status, 401)
  assert.equal((await api('/api/cards', 'POST', { version: 0 })).status, 400)
  assert.equal((await api('/api/unknown')).status, 404)
})
