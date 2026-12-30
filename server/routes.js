import { restore } from './restore.js'
import { Router } from 'express'
import { add, modify } from './deck.js'
import { loadExamples } from './examples.js'
import { workspace } from './workspace.js'

export function routes(store) {
  const router = Router()
  router.use(workspace(store))
  router.get('/deck', (req, res) => {
    res.json({ ...res.locals.deck, day: res.locals.day })
  })
  router.post('/cards', async (req, res) => {
    add(res.locals.deck, req.body, res.locals.day)
    res.status(201)
    await res.locals.commit()
  })
  router.post('/restore', async (req, res) => {
    restore(res.locals.deck, req.body?.cards)
    await res.locals.commit()
  })
  router.post('/examples', async (req, res) => {
    loadExamples(res.locals.deck, res.locals.day)
    await res.locals.commit()
  })
  const change = action => async (req, res) => {
    const { deck, day, commit } = res.locals
    modify(deck, req.params.id, action, req.body ?? {}, day)
    await commit()
  }
  router.put('/cards/:id', change('edit'))
  router.delete('/cards/:id', change('remove'))
  router.post('/cards/:id/reviews', change('review'))
  return router
}
