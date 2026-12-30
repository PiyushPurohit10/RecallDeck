import { useEffect, useRef, useState } from 'react'
import { request } from './api.js'

export function useDeck() {
  const [deck, setDeck] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  async function run(path, method, fields = {}) {
    if (lock.current) return false
    lock.current = true
    setBusy(true)
    setError('')
    try {
      const next = await request(path, method, method ? { ...fields, version: deck.version } : undefined)
      setDeck(next)
      return true
    } catch (e) {
      setError(e.message || 'Unable to connect. Refresh to try again.')
      return false
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  useEffect(() => { run() }, [])
  return { deck, error, busy, run, refresh: () => run() }
}
