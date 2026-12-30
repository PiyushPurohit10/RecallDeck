export function downloadDeck({ cards, day }) {
  const blob = new Blob([JSON.stringify({ cards, exported: day }, null, 2)],
    { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'recalldeck-' + day + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}
