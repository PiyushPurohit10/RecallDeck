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

export async function request(path = '/deck', method = 'GET', body) {
  const response = await fetch('/api' + path, {
    method, headers: { Authorization: 'Bearer ' + deckKey(), 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body), signal: AbortSignal.timeout(25000)
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Could not save this change.')
  return data
}
