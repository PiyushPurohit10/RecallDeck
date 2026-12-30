import { createHash } from 'node:crypto'
import { fault } from './deck.js'
import { today } from '../shared/calendar.js'

export function workspace(store) {
  return async (req, res, next) => {
    const token = /^Bearer ([a-f0-9]{64})$/.exec(req.get('authorization') || '')?.[1]
    if (!token) throw fault(401, 'A valid deck key is required.')
    const key = createHash('sha256').update(token).digest('hex')
    const deck = await store.read(key)
    const day = today()
    const conflict = () => fault(409, 'Your deck changed in another tab. Refresh and try again.')
    res.locals.deck = deck
    res.locals.day = day
    res.locals.commit = async () => {
      const expected = deck.version
      if (req.body?.version !== expected) throw conflict()
      deck.version++
      if (!await store.save(key, expected, deck)) throw conflict()
      res.json({ ...deck, day })
    }
    next()
  }
}
