import { useState } from 'react'
import { Layers3, Plus, RefreshCw, Download, BookOpen, ChartColumn, CalendarCheck } from 'lucide-react'
import { useDeck } from './useDeck.js'
import { select } from '../shared/queries.js'
import { summarize } from '../shared/stats.js'
import { downloadDeck } from './backup.js'
import { Activity } from './Activity.jsx'
import { Editor } from './Editor.jsx'
import { Filters } from './Filters.jsx'
import { Hero } from './Hero.jsx'
import { Modal } from './Modal.jsx'
import { Problems } from './Problems.jsx'
import { Review } from './Review.jsx'

export function App() {
  const { deck, busy, error, run, refresh } = useDeck()
  const [library, setLibrary] = useState(false)
  const [filters, setFilters] = useState({})
  const [modal, setModal] = useState(null)
  const [notice, setNotice] = useState('')
  const close = () => { if (!busy) setModal(null) }
  function open(type, card, queue = []) {
    setNotice('')
    setModal({ type, card, queue })
  }
  const problem = error && <p className="error" role="alert">{error}
    <button disabled={busy} onClick={() => { setModal(null); refresh() }}>Refresh</button></p>
  if (!deck) return <main className="loading">{problem || 'Opening your deck…'}</main>
  const { day, cards } = deck
  const stats = summarize(cards, day)
  const due = select(cards, day, { due: true })
  const visible = library ? select(cards, day, filters) : due
  const { type, card, queue } = modal || {}
  const path = card ? '/cards/' + card.id : '/cards'
  const add = () => open('add')
  const titles = { add: 'Add problem', edit: 'Edit problem', review: 'Review problem', remove: 'Delete problem' }
  async function save(fields) {
    if (await run(path, card ? 'PUT' : 'POST', fields)) {
      setModal(null)
      setFilters({})
      setNotice(card ? 'Problem updated.' : 'Problem added to today’s queue.')
    }
  }
  async function grade(rating) {
    if (await run(path + '/reviews', 'POST', { rating })) {
      if (queue.length) open('review', queue[0], queue.slice(1))
      else { setModal(null); setNotice('Review saved. Your next date is scheduled.') }
    }
  }
  return <>
    <header className="mast"><div className="wrap row">
      <strong className="brand"><Layers3 /> RecallDeck</strong>
      <nav><button className={!library ? 'active' : ''} onClick={() => setLibrary(false)}>Today</button>
        <button className={library ? 'active' : ''} onClick={() => setLibrary(true)}>Library</button></nav>
      <button className="primary" onClick={add}><Plus /> Add problem</button>
    </div></header>
    <main className="wrap">
      <div className="row date"><span>{new Date(day + 'T00:00Z').toLocaleDateString('en-IN',
        { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' })} · IST</span>
        <div><button onClick={refresh} disabled={busy} className="icon" aria-label="Refresh deck"><RefreshCw /></button>
          <button className="icon" disabled={!cards.length} aria-label="Download JSON backup"
            title="Download JSON backup" onClick={() => downloadDeck(deck)}><Download /></button></div>
      </div>
      {!modal && problem}
      {deck.backupFailed && <p role="alert">Browser backup unavailable. Download a copy before leaving.</p>}
      {notice && <p role="status">{notice}</p>}
      {!library && <Hero count={cards.length} stats={stats} start={() => open('review', due[0], due.slice(1))}
        add={add} examples={() => run('/examples', 'POST')} busy={busy} />}
      <div className="layout">
        <section className="list">
          <div className="row"><h2>{library ? 'Problem library' : 'Review queue'} <em>{visible.length}</em></h2>
            {!library && <button className="text" onClick={() => setLibrary(true)}>View all →</button>}</div>
          {library && <Filters cards={cards} value={filters} set={setFilters} />}
          {visible.length ? <Problems cards={visible} day={day} open={open}/> :
            <section className="empty"><BookOpen />
              <h3>{!cards.length ? 'Your deck is empty' : library ? 'No matching problems' : 'Nothing due today'}</h3>
              {!cards.length ? <button onClick={add}>Add your first problem</button> :
                library ? <button onClick={() => setFilters({})}>Reset filters</button> :
                  <button onClick={() => setLibrary(true)}>Practice from library</button>}
            </section>}
        </section>
        <aside>
          <section className="panel numbers">
            <div><BookOpen /> Problems <b>{cards.length}</b></div>
            <div><CalendarCheck /> Reviewed today <b>{stats.today}</b></div>
            <div title="Good or Easy ratings in the last seven days"><ChartColumn /> 7-day recall
              <b>{stats.accuracy === null ? '—' : stats.accuracy + '%'}</b></div>
          </section>
          <Activity stats={stats} />
        </aside>
      </div>
      <p className="fine">This deck is tied to this browser. Clearing site data removes your access. Export a copy to keep your notes.</p>
    </main>
    {modal && <Modal title={titles[type]} close={close}>
      {problem}
      {type === 'review' && <Review key={card.id} card={card} grade={grade} busy={busy} />}
      {(type === 'add' || type === 'edit') && <Editor card={card} save={save} busy={busy} cancel={close} />}
      {type === 'remove' && <><p>Remove “{card.title}” and its review history?</p>
        <footer><button onClick={close}>Cancel</button>
          <button className="danger" disabled={busy} onClick={async () => {
            if (await run(path, 'DELETE')) { setModal(null); setNotice('Problem removed.'); setFilters({}) }
          }}>Delete problem</button></footer></>}
    </Modal>}
  </>
}
