import { MongoClient } from 'mongodb'
import { blank } from './deck.js'

export async function connect(uri, dbName = 'recalldeck') {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000, maxPoolSize: 5 })
  await client.connect()
  const db = client.db(dbName)
  const collection = db.collection('decks')
  return {
    close: () => client.close(),
    ping: () => db.command({ ping: 1 }),
    async read(key) {
      const doc = await collection.findOne({ _id: key }, { projection: { _id: 0 } })
      return doc ?? blank()
    },
    async save(key, expected, deck) {
      try {
        const result = await collection.replaceOne({ _id: key, version: expected },
          { _id: key, ...deck }, { upsert: expected === 0 })
        return result.matchedCount === 1 || result.upsertedCount === 1
      } catch (error) {
        // Two first writes can race to insert the same workspace.
        if (error.code === 11000) return false
        throw error
      }
    }
  }
}
