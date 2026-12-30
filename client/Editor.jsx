import { useState } from 'react'
import { fields, levels, parseCard } from '../shared/fields.js'

export function Editor({ card = {}, save, busy, cancel }) {
  const [error, setError] = useState('')
  function submit(e) {
    e.preventDefault()
    try { save(parseCard(Object.fromEntries(new FormData(e.currentTarget)))) }
    catch (err) { setError(err.message) }
  }
  return <form onSubmit={submit}>
    <label>Problem name<input name="title" required autoFocus defaultValue={card.title}
      maxLength={fields.title} placeholder="e.g. Move Zeroes" /></label>
    <div className="pair">
      <label>Topic<input name="topic" required defaultValue={card.topic}
        maxLength={fields.topic} placeholder="Two pointers" /></label>
      <label>Difficulty<select name="level" defaultValue={card.level || levels[0]}>
        {levels.map(l => <option key={l}>{l}</option>)}</select></label>
    </div>
    <label>Practice link<input type="url" name="link" defaultValue={card.link}
      maxLength={fields.link} placeholder="https://leetcode.com/problems/…" /></label>
    <label>Hint<input name="hint" defaultValue={card.hint} maxLength={fields.hint}
      placeholder="A clue to jog your memory" /></label>
    <label>Solution notes<textarea name="notes" defaultValue={card.notes} rows="5"
      maxLength={fields.notes} placeholder="Describe your approach and complexity." /></label>
    {error && <p role="alert">{error}</p>}
    <footer><button type="button" onClick={cancel}>Cancel</button>
      <button className="primary" disabled={busy}>Save problem</button></footer>
  </form>
}
