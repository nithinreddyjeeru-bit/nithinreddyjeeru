import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Asterisk, Menu, X } from 'lucide-react'
import './Navbar.css'

const sections = ['About', 'Work', 'Playground', 'Process', 'Skills']

export function Wordmark() {
  return <span className="wordmark">NITHIN<sup>®</sup></span>
}

export default function Navbar({ motionControl }: { motionControl: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (window.location.hash.startsWith('#/project/')) {
        setCurrent('work')
        return
      }
      const boundary = (header.current?.offsetHeight ?? 0) + 36
      const visible = Array.from(document.querySelectorAll('main > section[id]'))
        .reverse().find(section => section.getBoundingClientRect().top <= boundary)
      setCurrent(visible?.id === 'case-study' ? 'work' : visible?.id ?? '')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const routeChanged = () => { setOpen(false); schedule() }
    const breakpoint = window.matchMedia('(min-width: 1025px)')
    const resized = () => { setOpen(false); schedule() }
    update()
    breakpoint.addEventListener('change', resized)
    window.addEventListener('hashchange', routeChanged)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      breakpoint.removeEventListener('change', resized)
      window.removeEventListener('hashchange', routeChanged)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return <header className="portfolio-header" ref={header}>
    <nav className="portfolio-nav" aria-label="Main navigation">
      <a href="#top" className="nav-signature" aria-label="Nithin Reddy home" onClick={() => setOpen(false)}>
        <span className="signature-stamp" aria-hidden="true"><Asterisk strokeWidth={3}/></span>
        <Wordmark/>
      </a>
      <button type="button" className="nav-trigger" ref={trigger}
        aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="portfolio-sections"
        onClick={() => setOpen(value => !value)}>{open ? <X/> : <Menu/>}</button>
      <div className="nav-sections" id="portfolio-sections" data-open={open}>
        {sections.map(label => <a key={label} href={'#' + label.toLowerCase()}
          aria-current={current === label.toLowerCase() ? 'location' : undefined}
          onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <div className="nav-tools">{motionControl}
        <a href="#contact" className="nav-contact" aria-current={current === 'contact' ? 'location' : undefined}
          onClick={() => setOpen(false)}>Let’s talk</a>
      </div>
    </nav>
  </header>
}
