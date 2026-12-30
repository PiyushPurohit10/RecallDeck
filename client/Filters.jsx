import { Search, X } from 'lucide-react'
import { topics } from '../shared/queries.js'
import { levels } from '../shared/fields.js'

export function Filters({ cards, value, set }) {
  const props = key => ({ value: value[key] || '',
    onChange: e => set({ ...value, [key]: e.target.value }) })
  return <div className="filters">
    <label className="search"><Search /><input type="search" aria-label="Search problems"
      placeholder="Search problems or notes" {...props('query')} /></label>
    <select aria-label="Topic" {...props('topic')}><option value="">All topics</option>
      {topics(cards).map(topic => <option key={topic}>{topic}</option>)}</select>
    <select aria-label="Difficulty" {...props('level')}><option value="">All levels</option>
      {levels.map(level => <option key={level}>{level}</option>)}</select>
    {Object.values(value).some(Boolean) && <button onClick={() => set({})}><X /> Clear</button>}
  </div>
}
