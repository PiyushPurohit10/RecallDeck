export function deckKey() {
  const name = 'recalldeck.key.v1'
  let key = localStorage.getItem(name)
  if (!key) {
    const bytes = crypto.getRandomValues(new Uint8Array(32))
    key = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
    localStorage.setItem(name, key)
  }
  return key
}

async function send(path = '/deck', method = 'GET', body) {
  const response = await fetch('/api' + path, {
    method, headers: { Authorization: 'Bearer ' + deckKey(), 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body), signal: AbortSignal.timeout(25000)
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Could not save this change.')
  return data
}

const backupKey = 'recalldeck.backup.v1'

export async function request(path, method, body) {
  let deck = await send(path, method, body)
  if (!method && deck.version === 0) {
    let backup
    try { backup = JSON.parse(localStorage.getItem(backupKey)) } catch { /* No usable copy. */ }
    if (backup?.cards?.length) {
      deck = await send('/restore', 'POST', { version: 0, cards: backup.cards })
    }
  }
  try {
    localStorage.setItem(backupKey, JSON.stringify({ cards: deck.cards }))
  } catch {
    deck.backupFailed = true
  }
  return deck
}
