import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function Modal({ title, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-label={title} onCancel={e => { e.preventDefault(); close() }}>
    <header className="row"><strong>{title}</strong>
      <button className="icon" aria-label="Close" onClick={close}><X /></button>
    </header>
    {children}
  </dialog>
}
