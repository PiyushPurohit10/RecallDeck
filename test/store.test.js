import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { memoryStore } from '../server/memory.js'

async function contract(store) {
  const id = randomUUID()
  const fresh = await store.read(id)
  assert.deepEqual(fresh, { version: 0, cards: [] })
  const one = { version: 1, cards: [{ title: 'One' }] }
  const writes = await Promise.all([store.save(id, 0, one), store.save(id, 0, one)])
  assert.equal(writes.filter(Boolean).length, 1)
  const copy = await store.read(id)
  copy.cards.pop()
  assert.deepEqual(await store.read(id), one)
  assert.equal(await store.save(id, 1, { version: 2, cards: [] }), true)
  assert.equal(await store.save(id, 1, one), false)
  assert.equal((await store.read(id)).version, 2)
}

test('memory store handles stale writes and isolates copies', () => contract(memoryStore()))
test('MongoDB handles simultaneous inserts and conflicting versions', {
  skip: !process.env.TEST_MONGODB_URI
}, async () => {
  const { connect } = await import('../server/mongo.js')
  const store = await connect(process.env.TEST_MONGODB_URI, 'recalldeck_test')
  try { await contract(store) } finally { await store.close() }
})
