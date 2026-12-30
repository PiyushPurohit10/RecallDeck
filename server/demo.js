import { createApp } from './app.js'
import { memoryStore } from './memory.js'

const port = Number(process.env.PORT || 3000)
createApp(memoryStore(), 'memory').listen(port, '127.0.0.1', () => {
  console.log('Local demo at http://127.0.0.1:' + port + ' (temporary storage)')
})
