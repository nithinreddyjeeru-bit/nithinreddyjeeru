import { ArrowUpRight } from 'lucide-react'
import { asset, projects, type Project } from '../data'
import { SectionLabel } from './ui'
export function ProjectArt({project:p}:{project:Project}) {
  return <div className={`project-art art-${p.slug}`}><img src={asset(p.cover)} alt={`${p.title} project artwork`} loading="lazy"/></div>
}
export default function FeaturedProjects() {
  return <section id="work" className="section-border section-space"><div className="shell"><SectionLabel n="02">Selected work</SectionLabel>
    <h2 className="section-title">Featured projects<span className="blue">.</span></h2>
    <div className="project-grid">{projects.map(p=><a key={p.slug} className="project" href={`#/project/${p.slug}`}>
      <ProjectArt project={p}/><div className="project-info"><div><p className="project-type">{p.type}</p><h3>{p.title}</h3></div><span className="circle-link"><ArrowUpRight size={22}/></span></div>
    </a>)}</div></div></section>
}
