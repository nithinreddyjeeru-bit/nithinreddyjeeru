import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Clapperboard, Laptop, Printer, Search, ClipboardList, Lightbulb, PanelsTopLeft, CodeXml, Rocket } from 'lucide-react'
import { projects, process, asset } from '../data'
import './CaseStudy.css'

const icons = [Laptop, Printer, Box, Clapperboard]
const steps = [Search, ClipboardList, Lightbulb, PanelsTopLeft, CodeXml, Rocket]

export default function CaseStudy() {
  const [active, setActive] = useState(0)
  const project = projects[active]
  return <section id="case-study" className="case-studies" aria-labelledby="case-title">
    <div className="case-shell">
      <header className="case-header">
        <div className="case-heading"><span>03.</span><h2 id="case-title">PROJECT<br/><b>CASE STUDIES</b></h2></div>
        <p>A closer look at my real projects —<br/>the ideas, process and results.</p>
        <img src={asset('case-study-character.png')} alt="" aria-hidden="true" loading="lazy" />
      </header>
      <div className="case-layout">
        <nav className="case-tabs" aria-label="Choose a case study">{projects.map((p,i) => {
          const Icon = icons[i]
          return <button type="button" key={p.slug} className={active===i?'is-active':''} aria-pressed={active===i} onClick={() => setActive(i)}><Icon aria-hidden="true"/><span>{p.title}</span><ArrowRight aria-hidden="true"/></button>
        })}</nav>
        <article className="case-panel" key={project.slug}>
          <div className="case-main">
            <div className="case-copy">
              <span className="case-kicker">CASE STUDY {String(active + 1).padStart(2, '0')}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="case-actions">
                <a className="case-primary" href={project.url} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={18} aria-hidden="true"/></a>
                <a className="case-secondary" href={`#/project/${project.slug}`}>Project details</a>
              </div>
            </div>
            <img src={asset(project.cover)} alt={`${project.title} project preview`} width={1536} height={1024} loading="lazy"/>
          </div>
          <aside className="case-overview"><h4>PROJECT OVERVIEW</h4><p>{project.overview}</p><h4>PROJECT TYPE</h4><p>{project.type}</p></aside>
        </article>
      </div>
      <div className="case-process"><h3>THE PROCESS</h3><ol>{process.map((step,i) => {const Icon=steps[i]; return <li key={step.n}><Icon aria-hidden="true"/><strong>{step.n}. {step.t}</strong><span>{step.d}</span></li>})}</ol></div>
      <div className="case-pagination"><button type="button" onClick={() => setActive((active+projects.length-1)%projects.length)}><ArrowLeft size={17} aria-hidden="true"/> PREVIOUS PROJECT</button><span>{String(active+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span><button type="button" onClick={() => setActive((active+1)%projects.length)}>NEXT CASE STUDY <ArrowRight size={17} aria-hidden="true"/></button></div>
    </div>
  </section>
}
