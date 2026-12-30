import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { connect } from '../server/mongo.js'
import { createApp } from '../server/app.js'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'

// Use a fresh test database after the first page load to mimic an empty container on wake.
const browser = await chromium.launch()
const uri = process.env.TEST_MONGODB_URI
assert.ok(uri, 'Point TEST_MONGODB_URI at the disposable CI database')
const stores = []
let server
async function start(port) {
  const store = await connect(uri, 'ui_' + randomUUID())
  stores.push(store)
  server = createApp(store).listen(port, '127.0.0.1')
  await once(server, 'listening')
  return server.address().port
}
async function stop() {
  await new Promise(resolve => server.close(resolve))
}

try {
  for (const width of [1280, 390]) {
    const port = await start(0)
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    page.setDefaultTimeout(8000)
    const button = name => page.getByRole('button', { name, exact: true })
    const heading = name => page.getByRole('heading', { name, exact: true }).waitFor()
    await page.goto('http://127.0.0.1:' + port)
    await button('Try sample deck').click()
    await heading('3 problems due')
    await button('Start review').click()
    await button('Reveal solution').click()
    await button('Good 3 days').click()
    await heading('2 problems due')
    await button('Close').click()
    await button('Add problem').click()
    await page.getByLabel('Problem name').fill('Review test')
    await page.getByLabel('Topic', { exact: true }).fill('Arrays')
    await button('Save problem').click()
    await heading('3 problems due')
    await button('Review test').waitFor()
    await stop()
    await start(port)
    await page.reload()
    await button('Review test').waitFor()
    await heading('3 problems due')
    await button('Library').click()
    await heading('Problem library 6')
    await page.getByRole('searchbox').fill('Review test')
    await heading('Problem library 1')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await page.close()
    await stop()
    console.log('Passed at width', width, 'including cold-start restoration')
  }
} finally {
  if (server?.listening) await stop()
  await Promise.all(stores.map(store => store.close()))
  await browser.close()
}
