import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

export const links = ['Work', 'About', 'Playground', 'Contact']
export function Wordmark() { return <span className="wordmark">NITHIN<sup>®</sup></span> }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = () => setOpen(false)
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('hashchange', close)
    window.addEventListener('keydown', escape)
    return () => { window.removeEventListener('hashchange', close); window.removeEventListener('keydown', escape) }
  }, [])
  return <header className="site-header"><nav className="nav-inner shell" aria-label="Main navigation">
    <a href="#top" aria-label="Nithin Reddy home" onClick={() => setOpen(false)}><Wordmark /></a>
    <div id="main-links" className={`main-links ${open ? 'is-open' : ''}`}>{links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>)}</div>
    <a className="availability" href="#contact"><i /> Open to opportunities</a>
    <button type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-links" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </nav></header>
}
