import { ArrowUpRight } from 'lucide-react'
import { asset, projects, type Project } from '../data'
import './FeaturedProjects.css'

const projectTags: Record<string, string[]> = {
  'charmila-computers': ['Business Website', 'E-commerce'],
  'bhima-print-solutions': ['Business Website', 'Printing'],
  'sd-classic-interiors': ['Interior Design', 'Business Website'],
  'anmol-anuragi': ['Portfolio', 'Creative Website'],
}

export function ProjectArt({project:p}:{project:Project}) {
  return <div className={`project-art art-${p.slug}`}><img src={asset(p.cover)} alt={`${p.title} project artwork`} loading="lazy"/></div>
}

export default function FeaturedProjects() {
  return <section id="work" className="featured-work" aria-labelledby="featured-title">
    <div className="featured-shell">
      <header className="featured-header">
        <div className="featured-heading">
          <span className="featured-sticker">02 — SELECTED WORKS</span>
          <h2 id="featured-title">FEATURED <span>PROJECTS</span></h2>
          <i className="featured-underline" aria-hidden="true" />
        </div>
        <p>A collection of real-world<br/>digital experiences I’ve<br/>designed and built.</p>
        <img className="featured-character" src={asset('featured-character.png')} alt="" aria-hidden="true" loading="lazy" />
      </header>
      <div className="featured-grid">
        {projects.map((p, index) => <article className={`featured-card featured-card-${p.slug}`} key={p.slug}>
          <div className="featured-card-copy">
            <div className="featured-card-heading"><span className="featured-number">{String(index + 1).padStart(2, '0')}</span><h3>{p.title}</h3></div>
            <p>{p.summary}</p>
            <ul aria-label={`${p.title} categories`}>{projectTags[p.slug]?.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <a href={`#/project/${p.slug}`}>EXPLORE PROJECT <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <div className="featured-card-image"><img src={asset(p.cover)} alt={`${p.title} project preview`} loading="lazy" /></div>
        </article>)}
      </div>
    </div>
  </section>
}
