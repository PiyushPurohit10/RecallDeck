import { createApp } from './app.js'
import { connect } from './mongo.js'

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'
const store = await connect(uri, process.env.MONGODB_DB || 'recalldeck')
const port = Number(process.env.PORT || 3000)
const server = createApp(store).listen(port, '0.0.0.0', () => {
  console.log('RecallDeck listening on port', port)
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(async () => { await store.close() }))
}
