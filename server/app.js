import express from 'express'
import { fileURLToPath } from 'node:url'
import { routes } from './routes.js'

export function createApp(store, mode = 'mongodb') {
  const app = express()
  app.disable('x-powered-by')
  app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff')
    res.set('Referrer-Policy', 'no-referrer')
    res.set('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'")
    next()
  })
  app.get('/health', async (req, res) => {
    await store.ping()
    res.json({ ok: true, mode })
  })
  app.use('/api/restore', express.json({ limit: '7mb' }))
  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  }, express.json({ limit: '24kb' }), routes(store),
  (req, res) => res.status(404).json({ error: 'Route not found.' }))
  app.use(express.static(fileURLToPath(new URL('../dist/', import.meta.url))))
  app.use((error, req, res, next) => {
    const status = error instanceof RangeError ? 400 : error.status || 500
    const message = error.type === 'entity.parse.failed' ? 'Invalid JSON.' :
      status >= 500 ? 'Storage unavailable. Try again shortly.' : error.message
    res.status(status).json({ error: message })
  })
  return app
}
