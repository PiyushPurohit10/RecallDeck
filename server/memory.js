import { blank } from './deck.js'

export function memoryStore() {
  const decks = new Map()
  return {
    async ping() { return true },
    async read(key) { return structuredClone(decks.get(key) ?? blank()) },
    async save(key, expected, deck) {
      if ((decks.get(key)?.version ?? 0) !== expected) return false
      decks.set(key, structuredClone(deck))
      return true
    }
  }
}
