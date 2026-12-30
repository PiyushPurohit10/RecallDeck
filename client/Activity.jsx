import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
const shortDay = date => new Date(date + 'T00:00Z')
  .toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' })

export function Activity({ stats }) {
  const [future, setFuture] = useState(false)
  const data = future ? stats.future : stats.week
  const max = Math.max(1, ...data.map(d => d.count))
  return <section className="panel activity">
    <div className="row"><h3>{future ? 'Due next' : 'Activity'}</h3><CalendarDays /></div>
    <p>{future ? 'Today and the next six days' : 'Reviews in the last seven days'}</p>
    <div className="bars">{data.map(({ date, count }) =>
      <div key={date} title={date + ' · ' + count}>
        <b>{count}</b><i style={{ height: 5 + count * 73 / max }} />
        <small>{shortDay(date)}</small>
      </div>)}</div>
    <button className="wide" onClick={() => setFuture(!future)}>
      {future ? 'Show recent activity' : 'See upcoming reviews'}</button>
  </section>
}
