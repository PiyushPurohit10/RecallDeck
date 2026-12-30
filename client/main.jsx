import { Component } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'
import './style.css'

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <main className="loading">
      <h2>Unable to display this deck</h2>
      <button onClick={() => location.reload()}>Reload</button>
    </main> : this.props.children
  }
}
createRoot(document.getElementById('root')).render(<Boundary><App /></Boundary>)
