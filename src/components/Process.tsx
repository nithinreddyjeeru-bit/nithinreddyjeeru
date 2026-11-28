import { useEffect, useRef, useState } from 'react'
import { asset, process } from '../data'
import { SectionLabel } from './ui'

const frames = ['Project brief', 'Reference board', 'Layout sketch', 'Visual design', 'Responsive preview', 'Finished website']

function DrawingBoard({ step }: { step: number }) {
  return <figure className="drawing-board">
    <figcaption><span>{frames[step]}</span><span>{process[step].n} / 06</span></figcaption>
    <div key={step} className={`drawing-stage drawing-${step}`} aria-hidden="true">
      {step < 2 ? <div className="brief-sheet">
        <strong>Charmila<br/>Computers</strong>
        {step === 0 ? <p>Computer sales<br/>Service &amp; repairs<br/>Custom PC builds</p> : <div className="reference-pair"><img src={asset('charmila.webp')} alt=""/><img src={asset('charmila-featured.png')} alt=""/></div>}
      </div> : step < 4 ? <div className="wire-sheet">
        <i/><div><strong>{step === 3 ? 'Custom PC builds' : ''}</strong><span/></div><footer><b/><b/><b/></footer>
      </div> : <div className="proof-screen"><img src={asset('charmila-featured.png')} alt=""/>{step === 4 && <div className="proof-phone"><img src={asset('charmila-featured.png')} alt=""/></div>}</div>}
    </div>
  </figure>
}

export default function Process() {
  const [step, setStep] = useState(0)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const rows = Array.from(list.current?.children ?? [])
    let frame = 0
    const update = () => {
      frame = 0
      const middle = window.innerHeight * .59
      const bounds = list.current?.getBoundingClientRect()
      if (!bounds || bounds.top > middle || bounds.bottom < middle) return
      const index = rows.findIndex(row => row.getBoundingClientRect().bottom > middle)
      if (index >= 0) setStep(index)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', schedule); cancelAnimationFrame(frame) }
  }, [])
  return <section id="process" className="workbench"><div className="wrap">
    <SectionLabel n="05">My process</SectionLabel>
    <h2 className="section-title">From idea to <em>impact.</em></h2>
    <div className="process-spread"><DrawingBoard step={step}/>
      <ol ref={list} className="process-script">{process.map((item, index) =>
        <li key={item.n}><button type="button" aria-pressed={index === step} onClick={() => setStep(index)}>
          <small>{item.n}</small><span><strong>{item.t}</strong><span>{item.d}</span></span>
        </button></li>)}</ol>
    </div>
  </div></section>
}
